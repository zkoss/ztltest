import { selectors } from "@playwright/test";
import type { Locator } from "@playwright/test";

declare const zk: any, jq: any;
export type ZkElement = Element & { ztlWidget?: any; ztlQuery?: object };

// --- Selector engines ---

// Selectors for ZK widgets, as ztl had: page.locator("zk=$tb") finds a widget by ZK's selector (a ZK id, @timebox,
// CSS), .locator("zkn=real") a sub-node of it, as $n("real"), and .locator("zkw=firstChild") a step in ZK's widget
// tree (firstChild() and the like below).
// Each element they return remembers, in ztlWidget, the widget it was found as: zk.Widget.$(n) alone gives a
// Treechildren's Tree and a Treeitem's Treerow, whose elements they use. The tag holds only for the locator that set
// it: a step reads its root's tag only within the same selector (ztlQuery), and a page script only when the
// locator's last step is one of these (widgetFound), so a locator without them gets ZK's own widget for the element.
export async function registerZkSelectors(): Promise<void> {
	await selectors.register("zk", () => {
		// the selector being run: its steps run in one task
		const query = () => {
			const w = window as any;
			if (!w.__ztlQuery) {
				w.__ztlQuery = {};
				queueMicrotask(() => (w.__ztlQuery = undefined));
			}
			return w.__ztlQuery;
		};
		// The widget the selector named: the one with its last $id or @name whose element this is, searched from the
		// element's own widget upward.
		const named = (el: Element, selector: string) => {
			const owner = zk.Widget.$(el);
			const [, kind, name] = /([$@])([\w-]+)[^\s>+~]*$/.exec(selector.replace(/\[[^\]]*\]|\([^)]*\)/g, "").trim()) ?? [];
			const fits = (w: any) => w.$n() === el && (kind === "$" ? w.id === name : w.widgetName === name);
			if (kind)
				for (let w = owner; w; w = w.parent) {
					if (fits(w)) return w;
					for (let c = w.firstChild; c; c = c.nextSibling) if (fits(c)) return c;
				}
			return owner;
		};
		return {
			queryAll(root: Node, selector: string) {
				if (typeof jq === "undefined") return [];
				const els = Array.from<ZkElement>(jq(selector)).filter((el) => root.contains(el));
				for (const el of els) {
					el.ztlWidget = named(el, selector);
					el.ztlQuery = query();
				}
				return els;
			},
			query(root: Node, selector: string) {
				return this.queryAll(root, selector)[0] ?? null;
			},
		};
	});
	await selectors.register("zkn", () => {
		const query = () => {
			const w = window as any;
			if (!w.__ztlQuery) {
				w.__ztlQuery = {};
				queueMicrotask(() => (w.__ztlQuery = undefined));
			}
			return w.__ztlQuery;
		};
		return {
			queryAll(root: ZkElement, name: string) {
				const tagged = root.ztlQuery === query() ? root.ztlWidget : undefined;
				const owner = typeof zk === "undefined" ? null : (tagged ?? zk.Widget.$(root));
				if (!owner) return [];
				// ZK's $n(name), which a Treeitem hands to its Treerow, but leaving no miss in ZK's cache: $n keeps
				// a miss until the widget is redrawn, so a look made before ZK adds the node (a Listbox's scrollbar,
				// drawn on a timer) would hide it from the test and from ZK itself. Misses are cleared on the widget
				// and its children, where a Treeitem's look goes, before the look (one stored earlier) and after it
				// (its own).
				const forgetMisses = () => {
					for (let w = owner, c = owner.firstChild; w; w = c, c = c?.nextSibling)
						if (w._subnodes?.[name] === "n/a") delete w._subnodes[name];
				};
				forgetMisses();
				const node: ZkElement | null = owner.$n(name) ?? null;
				if (!node) forgetMisses();
				if (node) {
					node.ztlWidget = owner;
					node.ztlQuery = query();
				}
				return node ? [node] : [];
			},
			query(root: Node, name: string) {
				return this.queryAll(root, name)[0] ?? null;
			},
		};
	});
	await selectors.register("zkw", () => {
		const query = () => {
			const w = window as any;
			if (!w.__ztlQuery) {
				w.__ztlQuery = {};
				queueMicrotask(() => (w.__ztlQuery = undefined));
			}
			return w.__ztlQuery;
		};
		return {
			queryAll(root: ZkElement, step: string) {
				if (!["firstChild", "lastChild", "nextSibling", "previousSibling"].includes(step))
					throw new Error(`zkw=${step}: not a widget-tree step`);
				const tagged = root.ztlQuery === query() ? root.ztlWidget : undefined;
				const widget = typeof zk === "undefined" ? null : (tagged ?? zk.Widget.$(root))?.[step];
				const node: ZkElement | undefined = widget?.$n();
				if (node) {
					node.ztlWidget = widget;
					node.ztlQuery = query();
				}
				return node ? [node] : [];
			},
			query(root: Node, step: string) {
				return this.queryAll(root, step)[0] ?? null;
			},
		};
	});
}

// Whether the locator's element was found by a zk=, zkn= or zkw= step, so a page script takes the widget that step
// tagged it with. Steps that only narrow what it found (nth=, a filter) keep it so.
export function widgetFound(locator: Locator): boolean {
	return foundByWidgetStep(String((locator as any)._selector));
}

function foundByWidgetStep(selector: string): boolean {
	const steps = selectorSteps(selector);
	for (let i = steps.length - 1; i >= 0; i--) {
		const step = steps[i];
		if (/^(nth=|visible=|internal:(has|has-not|has-text|has-not-text|and|describe)=)/.test(step)) continue;
		// another locator chained on: its own last step decides
		if (step.startsWith("internal:chain=")) return foundByWidgetStep(JSON.parse(step.slice(15)));
		return /^zk[nw]?=/.test(step);
	}
	return false;
}

// A selector's steps: split at " >> " outside the double-quoted values Playwright writes for its own steps.
function selectorSteps(selector: string): string[] {
	const steps: string[] = [];
	let start = 0;
	let quoted = false;
	for (let i = 0; i < selector.length; i++) {
		if (quoted) {
			if (selector[i] === "\\") i++;
			else if (selector[i] === '"') quoted = false;
		} else if (selector[i] === '"') quoted = true;
		else if (selector.startsWith(" >> ", i)) {
			steps.push(selector.slice(start, i));
			start = i + 4;
			i += 3;
		}
	}
	steps.push(selector.slice(start));
	return steps;
}

// --- The widget tree ---

// ztl's widget-tree steps, as locators on the child or sibling widget's element: let item = firstChild(listbox);
// item = nextSibling(item); A widget with no element of its own (a <script>) can't be stepped onto.
export function firstChild(widget: Locator): Locator {
	return widget.locator("zkw=firstChild");
}

export function lastChild(widget: Locator): Locator {
	return widget.locator("zkw=lastChild");
}

export function nextSibling(widget: Locator): Locator {
	return widget.locator("zkw=nextSibling");
}

export function previousSibling(widget: Locator): Locator {
	return widget.locator("zkw=previousSibling");
}
