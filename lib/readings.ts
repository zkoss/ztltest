import { expect as baseExpect } from "@playwright/test";
import type { Locator } from "@playwright/test";
import { test } from "./fixtures";
import { widgetFound } from "./selectors";
import type { ZkElement } from "./selectors";

declare const zk: any, jq: any;

// A value read from the page: `await reading` reads it once, and `await expect(reading).toBe(3)` reads it again until
// the check passes. Without `await`, it reads nothing.
export class Reading<T> implements PromiseLike<T> {
	constructor(
		readonly label: string,
		private readonly once: () => Promise<T>,
		// what a check by expect reads
		readonly checked: () => Promise<T> = once,
		// what expectEqual and expectEqualWithin read: undefined while the element is missing
		readonly now: () => Promise<T | undefined> = once,
	) {}
	then<A = T, B = never>(
		ok?: ((value: T) => A | PromiseLike<A>) | null,
		fail?: ((reason: unknown) => B | PromiseLike<B>) | null,
	): Promise<A | B> {
		return this.once().then(ok, fail);
	}
}

// Runs a script on the element. It waits for the element, so no check passes on a missing one.
function readElement<T, A>(
	label: string,
	element: Locator,
	script: (n: any, input: { arg: A; found: boolean }) => T,
	arg: A,
): Reading<T> {
	const input = { arg, found: widgetFound(element) };
	// Playwright's types can't follow A through to the page
	const run = script as (n: any, input: any) => T;
	return new Reading(
		label,
		() => element.evaluate(run, input),
		// the check's own timeout ends the wait
		() => element.evaluate(run, input, { timeout: 0 }),
		async () => ((await element.count()) ? element.evaluate(run, input) : undefined),
	);
}

export function nChildren(widget: Locator): Reading<number> {
	return readElement(
		`nChildren(${widget})`,
		widget,
		(n, { found }) => ((found && n.ztlWidget) || zk.Widget.$(n))?.nChildren,
		undefined,
	);
}

// Calls the widget's getter: attr(db, "value") calls getValue(). If the page shows the value, check that instead
// (toHaveValue on an input, toHaveText on a Label).
export function attr(widget: Locator, name: string): Reading<any> {
	return readElement(
		`attr(${widget}, "${name}")`,
		widget,
		(n, { arg: name, found }) =>
			((found && n.ztlWidget) || zk.Widget.$(n))["get" + name[0].toUpperCase() + name.slice(1)](),
		name,
	);
}

// A property of the element, or a path to one: prop(row, "style.display").
export function prop(element: Locator, path: string): Reading<any> {
	return readElement(
		`prop(${element}, "${path}")`,
		element,
		(n, { arg: path }) => path.split(".").reduce((o: any, key: string) => o?.[key], n),
		path,
	);
}

// The element's computed style, by its CSS name: css(inner, "margin-left"). To check a style, use toHaveCSS.
export function css(element: Locator, name: string): Reading<string> {
	return readElement(
		`css(${element}, "${name}")`,
		element,
		(n, { arg: name }) => getComputedStyle(n).getPropertyValue(name),
		name,
	);
}

// jQuery's measure of the element, in whole pixels: measure(col, "outerWidth").
type Measure =
	| "width"
	| "height"
	| "innerWidth"
	| "innerHeight"
	| "outerWidth"
	| "outerHeight"
	| "offsetLeft"
	| "offsetTop"
	| "positionLeft"
	| "positionTop"
	| "scrollLeft"
	| "scrollTop"
	| "scrollWidth"
	| "scrollHeight";
export function measure(element: Locator, name: Measure): Reading<number> {
	return readElement(`measure(${element}, "${name}")`, element, (n, { arg: name }) => {
		const $n = jq(n);
		switch (name) {
			case "offsetLeft":
				return Math.trunc($n.offset().left);
			case "offsetTop":
				return Math.trunc($n.offset().top);
			case "positionLeft":
				return Math.trunc($n.position().left);
			case "positionTop":
				return Math.trunc($n.position().top);
			case "scrollWidth":
			case "scrollHeight":
				return Math.trunc(n[name]);
			default:
				return Math.trunc($n[name]());
		}
	}, name);
}

// Pass the element that scrolls, such as a Listbox's body: hasVScrollbar(listbox.locator("zkn=body")). Hidden (overlay)
// scrollbars count too.
export function hasVScrollbar(element: Locator): Reading<boolean> {
	return scrolls(element, true);
}

export function hasHScrollbar(element: Locator): Reading<boolean> {
	return scrolls(element, false);
}

function scrolls(element: Locator, vertical: boolean): Reading<boolean> {
	const name = vertical ? "hasVScrollbar" : "hasHScrollbar";
	return readElement(`${name}(${element})`, element, (n: HTMLElement & ZkElement, { arg: vertical, found }) => {
		const own = ((found && n.ztlWidget) || zk.Widget.$(n))?._scrollbar;
		if (own) return !!(vertical ? own.hasVScroll() : own.hasHScroll());
		const overflow = getComputedStyle(n)[vertical ? "overflowY" : "overflowX"];
		const larger = vertical ? n.scrollHeight > n.clientHeight : n.scrollWidth > n.clientWidth;
		return larger && /auto|scroll/.test(overflow);
	}, vertical);
}

// Runs a function on the widget in the page: await evaluateWidget(box, (w) => w.open()). The function sees only its own
// code and `arg`. Don't put an action inside expect, which would run it again on every retry.
export function evaluateWidget<R, A = undefined>(widget: Locator, fn: (w: any, arg: A) => R, arg?: A): Reading<Awaited<R>> {
	return readElement(
		`evaluateWidget(${widget}, ${fn})`,
		widget,
		(n, { arg: [source, arg], found }) =>
			new Function(`return (${source})`)()((found && n.ztlWidget) || zk.Widget.$(n), arg),
		[String(fn), arg] as const,
	);
}

type CheckOptions = string | { message?: string; timeout?: number };

// Playwright's expect, which also takes a reading. expect.soft and expect.configure don't.
const expect = new Proxy(baseExpect, {
	apply(target, self, args: [unknown, CheckOptions?]) {
		const [actual, options] = args;
		if (!(actual instanceof Reading)) return Reflect.apply(target, self, args);
		const { message = actual.label, ...rest } = typeof options === "string" ? { message: options } : (options ?? {});
		return target.poll(actual.checked, { message, ...rest });
	},
}) as (<T>(reading: Reading<T>, options?: CheckOptions) => ReturnType<typeof baseExpect.poll<T | undefined>>) &
	typeof baseExpect;
export { expect };

// Checks that two numbers or readings differ by at most `tolerance`, and reads again until they do:
// await expectEqualWithin(measure(groupfoot, "outerHeight"), measure(group, "outerHeight"), 3);
type Tolerant = number | Reading<number>;
export async function expectEqualWithin(a: Tolerant, b: Tolerant, tolerance: number, message?: string): Promise<void> {
	const name = (v: Tolerant) => (v instanceof Reading ? v.label : String(v));
	const read = (v: Tolerant) => (v instanceof Reading ? v.now() : v);
	const title = `expectEqualWithin(${name(a)}, ${name(b)}, ${tolerance})`;
	await test.step(
		title,
		async () => {
			let values: (number | undefined)[] = [];
			try {
				await expect
					.poll(async () => {
						values = [await read(a), await read(b)];
						return values.includes(undefined) ? Infinity : Math.abs(values[0]! - values[1]!);
					})
					.toBeLessThanOrEqual(tolerance);
			} catch (e) {
				const [x, y] = values.map((v) => v ?? "missing");
				const why = values.includes(undefined)
					? "a value is missing"
					: `they differ by ${Math.abs(values[0]! - values[1]!)}, more than ${tolerance}`;
				const what = `${name(a)} = ${x} and ${name(b)} = ${y}: ${why}`;
				throw new Error(message ? `${message}\n${what}` : what, { cause: e });
			}
		},
		{ box: true },
	);
}

// Checks that two values or readings are the same, and reads again until they are:
// await expectEqual(measure(body, "outerWidth"), measure(win, "outerWidth"));
export async function expectEqual<T>(a: T | Reading<T>, b: T | Reading<T>, message?: string): Promise<void> {
	const name = (v: T | Reading<T>) => (v instanceof Reading ? v.label : JSON.stringify(v));
	const read = (v: T | Reading<T>) => (v instanceof Reading ? v.now() : v);
	await test.step(
		`expectEqual(${name(a)}, ${name(b)})`,
		async () => {
			let values: (T | undefined)[] = [];
			try {
				await expect
					.poll(async () => {
						values = [await read(a), await read(b)];
						return !values.includes(undefined) && values[0] === values[1];
					})
					.toBe(true);
			} catch (e) {
				const [x, y] = values.map((v) => (v === undefined ? "missing" : JSON.stringify(v)));
				const why = values.includes(undefined) ? "a value is missing" : "they differ";
				const what = `${name(a)} = ${x} and ${name(b)} = ${y}: ${why}`;
				throw new Error(message ? `${message}\n${what}` : what, { cause: e });
			}
		},
		{ box: true },
	);
}
