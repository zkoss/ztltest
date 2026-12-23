import { expect as baseExpect } from "@playwright/test";
import type { Locator } from "@playwright/test";
import { test } from "./fixtures";
import { widgetFound } from "./selectors";
import type { ZkElement } from "./selectors";

declare const zk: any, jq: any;

// --- Readings: ztl's reads, retried by expect ---

// A value read from the page: `await reading` reads it once, and `await expect(reading).toBe(3)` reads it again until
// the check passes, as expect does with a locator. It reads nothing until then, so a reading is always awaited or
// checked. The helpers below return one for each of ztl's reads.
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

// A reading of an element by a page script, which gets the element, `arg` and whether the locator found it as a widget
// (widgetFound). Awaited, it waits for the element, as locator.evaluate does, and a check by expect waits for it as
// long as the check does, so no check passes on a missing element.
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

// ztl's nChildren(): how many child widgets the widget has. await expect(nChildren(tc)).toBe(3);
export function nChildren(widget: Locator): Reading<number> {
	return readElement(
		`nChildren(${widget})`,
		widget,
		(n, { found }) => ((found && n.ztlWidget) || zk.Widget.$(n))?.nChildren,
		undefined,
	);
}

// ztl's attr() on a widget: the widget's getter, attr(db, "value") calling getValue(). Check what the page shows
// instead where it shows it (toHaveValue on the input, toHaveText on a Label).
export function attr(widget: Locator, name: string): Reading<any> {
	return readElement(
		`attr(${widget}, "${name}")`,
		widget,
		(n, { arg: name, found }) =>
			((found && n.ztlWidget) || zk.Widget.$(n))["get" + name[0].toUpperCase() + name.slice(1)](),
		name,
	);
}

// ztl's attr() on an element: a property path of the element. await expect(prop(row, "style.display")).toBe("");
export function prop(element: Locator, path: string): Reading<any> {
	return readElement(
		`prop(${element}, "${path}")`,
		element,
		(n, { arg: path }) => path.split(".").reduce((o: any, key: string) => o?.[key], n),
		path,
	);
}

// ztl's css(): the element's computed style, by its CSS name, as jQuery's css() read it ("12px", "block"). A reading:
// const left = await css(win, "left"); parseInt(await css(inner, "margin-left")). A check is toHaveCSS.
export function css(element: Locator, name: string): Reading<string> {
	return readElement(
		`css(${element}, "${name}")`,
		element,
		(n, { arg: name }) => getComputedStyle(n).getPropertyValue(name),
		name,
	);
}

// A jQuery measure of the element (height(), offsetTop()…) in whole pixels, as ztl's DSL read it. A reading:
// await expect(measure(col, "outerWidth")).toBe(20); const top = await measure(popup, "positionTop");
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

// Whether an element scrolls vertically / horizontally, as ztl's hasVScrollbar / hasHScrollbar: ZK's own scrollbar if
// the widget has one, else content larger than the element, so 0 px overlay scrollbars count too. Pass the element
// that scrolls (a Listbox's body: listbox.locator("zkn=body")). A reading:
// await expect(hasVScrollbar(body)).toBe(true);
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

// Runs a function on the widget in the page, as ztl's evalScript on a widget did: await evaluateWidget(box, (w) =>
// w.open()). As with locator.evaluate, the function sees only its own code and arg. It runs each time it is awaited
// or checked: await an action, and keep actions out of expect, which runs them again on every retry.
export function evaluateWidget<R, A = undefined>(widget: Locator, fn: (w: any, arg: A) => R, arg?: A): Reading<Awaited<R>> {
	return readElement(
		`evaluateWidget(${widget}, ${fn})`,
		widget,
		(n, { arg: [source, arg], found }) =>
			new Function(`return (${source})`)()((found && n.ztlWidget) || zk.Widget.$(n), arg),
		[String(fn), arg] as const,
	);
}

// --- Checks ---

type CheckOptions = string | { message?: string; timeout?: number };

// Playwright's expect, which also takes a reading and retries it: await expect(nChildren(tc)).toBe(3).
// expect.soft and expect.configure don't take a reading.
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

// ztl's verifyTolerant: the two values differ by at most `tolerance`. Each is a number or a reading; a reading is
// read again until the check passes, as expect does, and a failure gives both values, after the message if there is
// one. A sum is read once into a constant first:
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

// ztl's verifyEquals with a read on both sides: the two values are the same. Each is a value or a reading; a reading
// is read again until they match, as expect does, and a failure gives both values, after the message if there is one.
// A sum is read once into a constant first: await expectEqual(measure(body, "outerWidth"), measure(win, "outerWidth"));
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
