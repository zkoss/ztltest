import type { Locator } from "@playwright/test";
import { currentIsMac } from "./current-test";
import { expect } from "./readings";
import { widgetFound } from "./selectors";
import type { ZkElement } from "./selectors";
import { zkSettled } from "./waiting";

declare const zk: any, jq: any;
type Point = { x: number; y: number };

// --- Leaving a field ---

// Blurs a field the way ztl's blur(x) did, once ZK has finished any mouse-down: after a click, ZK keeps the clicked
// widget as the current focus until a 0 ms timer clears zk._cfByMD, and a blur before that skips the commit (no
// onChange). ztl's slow steps always came after it. Use it for every blur. Given a widget whose input is inside it
// (a Datebox, a Combobox), it blurs the input that has the focus.
export async function blurField(field: Locator): Promise<void> {
	await field.page().waitForFunction(() => typeof zk === "undefined" || !zk._cfByMD);
	await field.evaluate((n: HTMLElement) => {
		const focused = document.activeElement;
		(focused instanceof HTMLElement && n.contains(focused) ? focused : n).blur();
	});
}

// --- Line start and end ---

// Moves a field's caret to the start or end of its line with the key a user presses for it: Home or End, or ⌘← or ⌘→
// on a Mac, where Home and End scroll the page instead. For a step that only places the caret; a test of Home or End
// themselves presses them and reads the isMac fixture.
export async function caretToLineStart(field: Locator): Promise<void> {
	await field.press(currentIsMac ? "Meta+ArrowLeft" : "Home");
}

export async function caretToLineEnd(field: Locator): Promise<void> {
	await field.press(currentIsMac ? "Meta+ArrowRight" : "End");
}

// --- Scrolling ---

// Scrolls a widget with the mouse wheel to percent % of its scroll range, as ztl did, and waits until it's there.
// The wheel turns where the widget itself would take it: its middle, or, if something covers that (an open popup),
// the first free point of a 5 × 5 grid over it. horScroll can't scroll a Grid or Listbox with <frozen>: use
// nativeFrozenScroll.
export function verScroll(widget: Locator, percent: number): Promise<void> {
	return scrollToPercent(widget, percent, true);
}

export function horScroll(widget: Locator, percent: number): Promise<void> {
	return scrollToPercent(widget, percent, false);
}

async function scrollToPercent(widget: Locator, percent: number, vertical: boolean): Promise<void> {
	const found = widgetFound(widget);
	// a Grid, Listbox or Tree with render on demand sizes its padding, which is part of the range, on a timer after it
	// is sized, which can come after the page has gone idle
	await expect
		.poll(
			() =>
				widget.evaluate((n: ZkElement, found) => {
					const wgt = (found && n.ztlWidget) || zk.Widget.$(n);
					return !(wgt?._pendOnRender && document.getElementById(`${wgt.uuid}-bpad`));
				}, found),
			{ message: "the widget has sized its render-on-demand padding" },
		)
		.toBe(true);
	// ZK's own scrollbar (nativebar="false"): drag its thumb, as a mouse user would. (Its wheel can't be used: a wheel to
	// the right doesn't move it.)
	const own = await widget.evaluate((n: ZkElement, [vertical, found]) => {
		const bar = ((found && n.ztlWidget) || zk.Widget.$(n))?._scrollbar;
		if (!bar || !(vertical ? bar.needV : bar.needH)) return null;
		return {
			area: bar.cave.id as string,
			thumb: bar.$n(vertical ? "ver-indicator" : "hor-indicator").id as string,
			limit: (vertical ? bar.vLimit : bar.hLimit) as number,
			ratio: (vertical ? bar.vRatio : bar.hRatio) as number,
		};
	}, [vertical, found] as const);
	if (own) return dragOwnScrollbar(widget, own, Math.round((own.limit * percent) / 100), vertical);
	const { node, from, target, atEnd, end } = await widget.evaluate(
		(n: ZkElement, [percent, vertical, found]) => {
			const wgt = (found && n.ztlWidget) || zk.Widget.$(n);
			const [body, cave, bpad, tpad] = ["body", "cave", "bpad", "tpad"].map((name) => wgt.$n(name));
			const size = (e: Element | undefined) => (e ? Math.trunc(vertical ? jq(e).height() : jq(e).width()) : 0);
			const scrollRange = (e: Element) =>
				vertical ? e.scrollHeight - e.clientHeight : e.scrollWidth - e.clientWidth;
			const usual = body ?? cave ?? wgt.$n();
			// the element given scrolls instead when it can and the widget's body or cave can't: a Combobox's popup
			const part = n !== usual && scrollRange(n) >= 1 && scrollRange(usual) < 1;
			const s = part ? n : usual;
			const end = scrollRange(s);
			// percent of the content beyond the widget's body or cave, as ztl took it; of its own scroll range for a
			// part or a widget with neither
			let range = !part && (body || cave) ? size(cave) - size(body) : end;
			if (!part && vertical && bpad && tpad) range += bpad.offsetHeight + tpad.offsetHeight;
			const target = Math.min(Math.abs(Math.round((range * percent) / 100)), end);
			return {
				node: part ? "" : body ? "body" : cave ? "cave" : "",
				from: vertical ? s.scrollTop : s.scrollLeft,
				target,
				atEnd: target >= end - 1,
				end,
			};
		},
		[percent, vertical, found] as const,
	);
	// fail, rather than pass without scrolling
	if (percent !== 0 && end < 1)
		throw new Error(
			`${vertical ? "verScroll" : "horScroll"}(${widget}, ${percent}): ${node ? `its ${node}` : "it"} doesn't scroll`,
		);
	const scroller = node ? widget.locator(`zkn=${node}`) : widget;
	if (target !== from) {
		await scroller.hover({ position: await freePoint(scroller) });
		// from the nearest whole pixel: Firefox keeps a fractional position (the end of a range of fractional heights)
		// but scrolls a wheel in whole pixels, so the exact distance could stop short by the fraction
		const delta = target - Math.round(from);
		await widget.page().mouse.wheel(vertical ? 0 : delta, vertical ? delta : 0);
	}
	const read = () => scroller.evaluate((n, vertical) => (vertical ? n.scrollTop : n.scrollLeft), vertical);
	const message = `the ${node || "widget"} scrolls to ${atEnd ? "its end, " : ""}${target}`;
	// render on demand can move the end a pixel further once the last rows arrive, and takes the scroll with it
	if (atEnd) await expect.poll(read, { message }).toBeGreaterThanOrEqual(target - 0.5);
	// to the nearest pixel: Firefox's scroll keeps the fraction it started from, which can be half a pixel
	else await expect.poll(async () => Math.round(await read()), { message }).toBe(target);
}

// Drags a ZK scrollbar's thumb so the content scrolls to target (a thumb pixel moves `ratio` content pixels), and waits
// until it's there, to the nearest thumb pixel; past an end it stops at the end.
async function dragOwnScrollbar(
	widget: Locator,
	own: { area: string; thumb: string; limit: number; ratio: number },
	target: number,
	vertical: boolean,
): Promise<void> {
	const page = widget.page();
	const found = widgetFound(widget);
	const position = () =>
		widget.evaluate(
			(n: ZkElement, [vertical, found]) =>
				((found && n.ztlWidget) || zk.Widget.$(n))._scrollbar._pos?.[vertical ? 1 : 0] ?? 0,
			[vertical, found] as const,
		);
	await page.locator(`[id="${own.area}"]`).hover(); // shows the bar
	const box = await page.locator(`[id="${own.thumb}"]`).boundingBox();
	if (!box) throw new Error("the ZK scrollbar's thumb has no box: is the bar shown?");
	// an end is dragged past, as a user drags to it
	const past = target >= own.limit ? 5 : target <= 0 ? -5 : 0;
	const move = (target - (await position())) / own.ratio + past;
	const x = box.x + box.width / 2;
	const y = box.y + box.height / 2;
	await page.mouse.move(x, y);
	await page.mouse.down();
	await page.mouse.move(vertical ? x : x + move, vertical ? y + move : y, { steps: 5 });
	await page.mouse.up();
	await expect
		.poll(async () => Math.abs((await position()) - target), { message: `the ZK scrollbar scrolls to ${target}` })
		.toBeLessThanOrEqual(Math.ceil(own.ratio));
}

// A point of the element that the element itself would take, relative to its top-left: its middle unless something
// covers it, else the first free point of a 5 × 5 grid; undefined (hover's own middle) if none is free.
async function freePoint(element: Locator): Promise<Point | undefined> {
	await element.scrollIntoViewIfNeeded();
	return element.evaluate((n) => {
		const box = n.getBoundingClientRect();
		const fractions = [0.5, 0.1, 0.3, 0.7, 0.9];
		for (const fy of fractions)
			for (const fx of fractions) {
				const hit = document.elementFromPoint(box.left + box.width * fx, box.top + box.height * fy);
				if (hit && n.contains(hit)) return { x: box.width * fx, y: box.height * fy };
			}
		return undefined;
	});
}

// Scrolls a Grid or Listbox with <frozen> sideways, through Frozen's own scrollbar, which a pointer can't reach.
export async function nativeFrozenScroll(widget: Locator, scrollLeft: number): Promise<void> {
	await widget
		.locator("zk=.z-frozen")
		.locator("zkn=scrollX")
		.evaluate((n, x) => {
			n.scrollLeft = x;
		}, scrollLeft);
}

// Scrolls a Grid or Listbox with <frozen> through Frozen's own scroll (_doScrollNow), as ztl's frozenScroll did, and
// waits for ZK, as waitResponse does. Pass the Scala's number.
export async function frozenScroll(widget: Locator, to: number): Promise<void> {
	await widget.evaluate(
		(n: ZkElement, [to, found]) => ((found && n.ztlWidget) || zk.Widget.$(n)).frozen._doScrollNow(to),
		[to, widgetFound(widget)] as const,
	);
	await zkSettled(widget.page());
}

// --- Dragging ---

// Drags from `from` to `to`, both relative to the element's top-left. Fails if `from` is outside the element.
export async function dragdropTo(element: Locator, from: Point, to: Point): Promise<void> {
	const page = element.page();
	await element.scrollIntoViewIfNeeded();
	const box = await element.boundingBox();
	if (!box) throw new Error(`dragdropTo: ${element} has no box on the page (hidden or detached)`);
	if (from.x < 0 || from.y < 0 || from.x >= box.width || from.y >= box.height)
		throw new Error(
			`dragdropTo: the press point ${from.x},${from.y} is outside the element (${Math.round(box.width)}×${Math.round(box.height)}), where a pointer would press something else`,
		);
	await page.mouse.move(box.x + from.x, box.y + from.y);
	await page.mouse.down();
	await page.mouse.move(box.x + to.x, box.y + to.y, { steps: 5 });
	await page.mouse.up();
}

// Drags from the element's center by `by`.
export async function dragAndDrop(element: Locator, by: Point): Promise<void> {
	const box = await element.boundingBox();
	if (!box) throw new Error(`dragAndDrop: ${element} has no box on the page (hidden or detached)`);
	const center = { x: box.width / 2, y: box.height / 2 };
	await dragdropTo(element, center, { x: center.x + by.x, y: center.y + by.y });
}
