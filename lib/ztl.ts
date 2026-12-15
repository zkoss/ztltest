// Helpers for the tests ported from ztl: ZK's selectors, each project's setup, and the ztl calls Playwright lacks.
// The helpers are globals on the running test's page, called by name with no import.
import { test as base, expect as baseExpect, selectors } from "@playwright/test";
import type { BrowserContext, Locator, Page, TestInfo } from "@playwright/test";
import type { AndroidDevice } from "playwright";
import { execFileSync } from "child_process";
import { readFileSync } from "fs";

declare const zAu: any, zk: any, jq: any;
type ZkElement = Element & { ztlWidget?: any; ztlQuery?: object };
type Point = { x: number; y: number };

// --- Project options (set in playwright.config.ts) ---

// How scrollbars look in a project (SCROLLBARS in the config), so results don't depend on the machine:
// "system" as the OS shows them, "overlay" hidden as on the Firefox VM, "classic" 15 px (on macOS, WebKit only).
export type Scrollbars = "system" | "overlay" | "classic";
const SCROLLBAR_CSS: Record<Exclude<Scrollbars, "system">, string> = {
	// WebKit ignores scrollbar-width
	overlay:
		"* { scrollbar-width: none !important; } ::-webkit-scrollbar { width: 0 !important; height: 0 !important; }",
	classic: "::-webkit-scrollbar { width: 15px; height: 15px; } ::-webkit-scrollbar-thumb { background: #c1c1c1; }",
};

// Which device a project emulates: "ios" on the ipad project, "android" on the android ones (a real device),
// "desktop" otherwise.
export type Platform = "desktop" | "ios" | "android";

// ANDROID_SERIAL=<device>[,<device>…] makes the run an Android run (playwright.config.ts): each worker drives one of
// those adb devices, and a test's context is that device's Chrome, so no desktop browser starts.
const ANDROID_SERIALS = process.env.ANDROID_SERIAL?.split(",").filter(Boolean) ?? [];
// Chrome's flags as the TestCafe Android provider expects them, put back when a worker leaves the device.
const PROVIDER_FLAGS = "chrome --disable-fre --no-default-browser-check --no-first-run";

// --- Selector engines ---

// Selectors for ZK widgets, as ztl had: page.locator("zk=$tb") finds a widget by ZK's selector (a ZK id, @timebox,
// CSS), .locator("zkn=real") a sub-node of it, as $n("real"), and .locator("zkw=firstChild") a step in ZK's widget
// tree (firstChild() and the like below).
// Each element they return remembers, in ztlWidget, the widget it was found as: zk.Widget.$(n) alone gives a
// Treechildren's Tree and a Treeitem's Treerow, whose elements they use. The tag holds only for the locator that set
// it: a step reads its root's tag only within the same selector (ztlQuery), and a page script only when the
// locator's last step is one of these (widgetFound), so a locator without them gets ZK's own widget for the element.
async function registerZkSelectors(): Promise<void> {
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
function widgetFound(locator: Locator): boolean {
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

// --- Fixtures ---

// The running test's page, for the helpers (a worker runs one test at a time).
let currentPage: Page | undefined;
function thePage(): Page {
	if (!currentPage) throw new Error("a ztl helper was called outside a test");
	return currentPage;
}

// zk.log() writes its message 300 ms later (zk.ts). This counts the messages not written yet, for zkIdle: ZK
// assigns window.zk once zk.log exists, and a timer set after ZK's, with the same delay, runs after it. It also keeps
// zk.startProcessing's timer out of countZKShortTimers: that timer only shows "Processing..." while a request runs,
// which zkIdle waits for, and ZK never clears the first request's.
function countZKLogWrites(): void {
	let zkObject: any;
	Object.defineProperty(window, "zk", {
		configurable: true,
		get: () => zkObject,
		set(value) {
			zkObject = value;
			const start = value?.startProcessing;
			if (typeof start === "function" && !start.ztlCounted)
				value.startProcessing = Object.assign(
					function (this: unknown, ...args: unknown[]) {
						const w = window as any;
						w.ztlNotBuild = true;
						try {
							return start.apply(this, args);
						} finally {
							w.ztlNotBuild = false;
						}
					},
					{ ztlCounted: true },
				);
			const log = value?.log;
			if (typeof log !== "function" || log.ztlCounted) return;
			value.log = Object.assign(
				function (this: unknown, ...args: unknown[]) {
					const w = window as any;
					w.ztlLogWrites = (w.ztlLogWrites ?? 0) + 1;
					const result = log.apply(this, args);
					setTimeout(() => w.jq(() => w.ztlLogWrites--), 300);
					return result;
				},
				{ ztlCounted: true },
			);
		},
	});
}

// ZK finishes some work on short timers after it goes idle, after building a page and after a reply: Grid.onSize builds
// its fake scrollbar 200 ms later, Listbox.onSize scrolls the selection into view 300 ms later. ztl's waitResponse()
// slept long enough after ZK went idle to cover them. This counts the pending setTimeout timers of at most 500 ms, for
// zkSettled; a longer one (Desktop.sync's 60 s, a page's own <timer>) is not ZK finishing its work.
function countZKShortTimers(): void {
	const pending = new Map<number, string>();
	const set = window.setTimeout;
	const clear = window.clearTimeout;
	(window as any).setTimeout = function (handler: unknown, delay?: number, ...args: unknown[]) {
		if (typeof handler !== "function" || !((delay ?? 0) <= 500) || (window as any).ztlNotBuild)
			return set(handler as TimerHandler, delay, ...args);
		const where = (new Error().stack ?? "").split("\n")[2]?.trim() ?? "";
		const id: number = set(function (this: unknown, ...a: unknown[]) {
			pending.delete(id);
			return handler.apply(this, a);
		}, delay, ...args);
		pending.set(id, `${delay ?? 0} ms ${where}`);
		return id;
	};
	(window as any).clearTimeout = function (id?: number) {
		if (id !== undefined) pending.delete(id);
		return clear(id);
	};
	(window as any).ztlShortTimers = () => [...pending.values()];
}

// Sets the run's ZK theme (THEME=iceblue) by ZK's zktheme cookie; unset keeps the server's default.
async function setTheme(
	context: BrowserContext,
	theme: string | undefined,
	baseURL: string | undefined,
): Promise<void> {
	if (theme) await context.addCookies([{ name: "zktheme", value: theme, url: new URL(baseURL!).origin }]);
}

// Whether the browser runs on macOS (the Mac's own browsers, the emulated iPad), as Playwright's own tests decide it:
// by the machine the tests run on, which in these runs is the browser's. An Android run drives a phone.
function runsOnMac(platform: Platform): boolean {
	return process.platform === "darwin" && platform !== "android";
}
let currentIsMac: boolean | undefined;

// An Android run's context: Chrome on the worker's device.
async function androidContext(
	{ androidBrowser: context, baseURL, theme, actionTimeout, navigationTimeout }: AndroidContextArgs,
	use: (context: BrowserContext) => Promise<void>,
	testInfo: TestInfo,
): Promise<void> {
	const earlier = new Set(context.pages());
	context.setDefaultTimeout(actionTimeout || 0);
	// Unset, a navigation would take the action timeout, not the test's as in a desktop context.
	context.setDefaultNavigationTimeout(navigationTimeout || 0);
	// Each test gets its own ZK session, as on desktop; the device's other cookies stay.
	await context.clearCookies({ domain: new URL(baseURL!).hostname });
	await setTheme(context, theme, baseURL);
	// The config's screenshot on failure and trace on the first retry cover only the contexts Playwright creates.
	if (testInfo.retry === 1) await context.tracing.start({ screenshots: true, snapshots: true });
	await use(context);
	const opened = context.pages().filter((page) => !earlier.has(page));
	if (testInfo.status !== testInfo.expectedStatus && opened[0])
		await testInfo.attach("screenshot", { body: await opened[0].screenshot(), contentType: "image/png" });
	if (testInfo.retry === 1) {
		const path = testInfo.outputPath("trace.zip");
		await context.tracing.stop({ path });
		await testInfo.attach("trace", { path, contentType: "application/zip" });
	}
	// Chrome reopens every tab left open at its next start.
	for (const page of opened) await page.close();
}
type AndroidContextArgs = {
	androidBrowser: BrowserContext;
	baseURL: string | undefined;
	theme: string | undefined;
	actionTimeout: number | undefined;
	navigationTimeout: number | undefined;
};

export const test = base.extend<
	{
		scrollbars: Scrollbars;
		touchPoints: number;
		windowOrientation: number | undefined;
		theme: string | undefined;
		knownFailure: void;
		ztlPage: void;
	},
	{
		zkSelectors: void;
		androidDevice: AndroidDevice;
		androidBrowser: BrowserContext;
		platform: Platform;
		isMac: boolean;
	}
>({
	scrollbars: ["system", { option: true }],
	theme: [undefined, { option: true }],
	// per worker, so a skip on it (ignoreBrowsers) is decided before a browser starts
	platform: ["desktop", { option: true, scope: "worker" }],
	// For an emulated iPad: WebKit reports 0 touch points on macOS, and ZK tells an iPad from a Mac by them (ZK-4451).
	touchPoints: [0, { option: true }],
	// For an emulated iPad: ZK reads a mobile browser's orientation from window.orientation, which macOS WebKit lacks.
	windowOrientation: [undefined, { option: true }],
	// On a Mac, Home and End scroll the page instead of moving a field's caret (macOS's key bindings), so a test of
	// Home or End themselves reads it: if (!isMac) await expect(…), or test.skip(({ isMac }) => isMac, "…") above it.
	isMac: [async ({ platform }, use) => use(runsOnMac(platform)), { scope: "worker" }],

	context: ANDROID_SERIALS.length
		? androidContext
		: async ({ context, scrollbars, touchPoints, windowOrientation, theme, baseURL }, use) => {
		await setTheme(context, theme, baseURL);
		await context.addInitScript(countZKLogWrites);
		await context.addInitScript(countZKShortTimers);
		if (touchPoints > 0)
			await context.addInitScript((n) => {
				Object.defineProperty(Navigator.prototype, "maxTouchPoints", { get: () => n, configurable: true });
			}, touchPoints);
		if (windowOrientation !== undefined)
			await context.addInitScript((n) => {
				Object.defineProperty(window, "orientation", { get: () => n, configurable: true });
			}, windowOrientation);
		// added once <head> exists, which is after init scripts run but before ZK mounts
		if (scrollbars !== "system")
			await context.addInitScript((css) => {
				const style = document.createElement("style");
				style.textContent = css;
				new MutationObserver((_, observer) => {
					if (!document.head) return;
					document.head.appendChild(style);
					observer.disconnect();
				}).observe(document, { childList: true, subtree: true });
			}, SCROLLBAR_CSS[scrollbars]);
		await use(context);
	},
	// An Android tab's size isn't emulated, so page.viewportSize() is null and windowResizeTo has nothing to start from:
	// emulate the size it has.
	page: ANDROID_SERIALS.length
		? async ({ context }, use) => {
				const page = await context.newPage();
				await page.setViewportSize(await page.evaluate(() => ({ width: innerWidth, height: innerHeight })));
				await use(page);
			}
		: async ({ page }, use) => use(page),
	// The worker's device: one worker per device, so each runs one Chrome at a time.
	androidDevice: [
		async ({}, use, workerInfo) => {
			const serial = ANDROID_SERIALS[workerInfo.parallelIndex];
			if (!serial) throw new Error(`${ANDROID_SERIALS.length} Android devices for more workers: lower --workers`);
			const { _android } = await import("playwright");
			const device = (await _android.devices({ omitDriverInstall: true })).find((d) => d.serial() === serial);
			if (!device) throw new Error(`Android device ${serial} not found; run adb connect first`);
			// A server on this machine is the device's localhost; any other the device reaches itself.
			const url = new URL(workerInfo.project.use.baseURL!);
			const local = ["localhost", "127.0.0.1"].includes(url.hostname);
			if (local) execFileSync("adb", ["-s", serial, "reverse", `tcp:${url.port}`, `tcp:${url.port}`]);
			await use(device);
			await device.shell("am force-stop com.android.chrome");
			await device.shell(`echo '${PROVIDER_FLAGS}' > /data/local/tmp/chrome-command-line`);
			if (local) execFileSync("adb", ["-s", serial, "reverse", "--remove", `tcp:${url.port}`]);
			await device.close();
		},
		{ scope: "worker" },
	],
	androidBrowser: [
		async ({ androidDevice }, use, workerInfo) => {
			const { baseURL, hasTouch, isMobile } = workerInfo.project.use;
			const context = await androidDevice.launchBrowser({ baseURL, hasTouch, isMobile });
			// A desktop context gets the registered selector engines; launchBrowser's doesn't (1.65), so hand them over.
			for (const selectorEngine of (selectors as any)._selectorEngines)
				await (context as any)._channel.registerSelectorEngine({ selectorEngine });
			await context.addInitScript(countZKLogWrites);
			await context.addInitScript(countZKShortTimers);
			await use(context);
			// context.close() leaves Chrome's tabs open.
			for (const page of context.pages()) await page.close();
			await context.close();
		},
		{ scope: "worker" },
	],
	// Set up ahead of ztlPage, so a known failure is skipped before a browser starts.
	knownFailure: [
		async ({ theme }, use, testInfo) => {
			const known = KNOWN_FAILURES.filter(
				(k) =>
					k.tests.includes(testInfo.title) &&
					k.platforms.includes(platformOf(testInfo.project.name)) &&
					k.themes.includes(theme ?? "marble"),
			);
			if (known.length && process.env.KNOWN_FAILURES !== "run") {
				const why = known.map(
					(k) => `known failure${k.ticket ? ` (${k.ticket})` : ""}: fails because ${k.failsBecause}`,
				);
				testInfo.skip(true, why.join("; "));
			}
			await use();
		},
		{ auto: true },
	],
	ztlPage: [
		async ({ page, isMac }, use) => {
			currentPage = page;
			currentIsMac = isMac;
			await use();
			currentPage = undefined;
		},
		{ auto: true },
	],
	zkSelectors: [
		async ({}, use) => {
			await registerZkSelectors();
			await use();
		},
		{ scope: "worker", auto: true },
	],
});

// --- Ignored browsers ---

// ztl's browser names and the projects they skip. chrome and edge are the installed Chrome and Edge, safari is
// desktop WebKit, ios the ipad project. Browsers no longer tested (ie9–ie11, edge_legacy, opera) are left out of lists.
type Browser = { browserName: string; channel: string | undefined; platform: Platform };
const IGNORED: Record<string, { name: string; skips: (b: Browser) => boolean }> = {
	ff: { name: "Firefox", skips: (b) => b.browserName === "firefox" },
	chrome: { name: "Chrome", skips: (b) => b.channel === "chrome" },
	edge: { name: "Edge", skips: (b) => b.channel === "msedge" },
	safari: { name: "Safari", skips: (b) => b.browserName === "webkit" && b.platform === "desktop" },
	ios: { name: "iOS", skips: (b) => b.platform === "ios" },
	android: { name: "Android", skips: (b) => b.platform === "android" },
	desktop: { name: "desktop browsers", skips: (b) => b.platform === "desktop" },
};

// Skips the file's test where ztl's @IgnoreBrowsers list says, before any browser starts: ignoreBrowsers("ios,ff"),
// above the test. A skip the port adds itself, for something a browser can't do by design, gives its own reason:
// ignoreBrowsers("ios", "ZK refits sizes on a phone or tablet only when it rotates").
function ignoreBrowsers(list: string, why?: string): void {
	const names = list.split(",").map((n) => n.trim());
	for (const n of names) if (!IGNORED[n]) throw new Error(`ignoreBrowsers("${list}"): no browser named "${n}"`);
	const shown = names.map((n) => IGNORED[n].name);
	const reason = why ?? `ignored on ${shown.length > 1 ? `${shown.slice(0, -1).join(", ")} and ${shown.at(-1)}` : shown[0]}`;
	test.skip(({ browserName, channel, platform }) => names.some((n) => IGNORED[n].skips({ browserName, channel, platform })), reason);
}

// The tests known to fail, from known-failures.json: one entry per cause, with its ticket (empty until filed), why
// the tests fail (failsBecause), the platforms and themes they fail in and the tests' ids. They're skipped there
// unless KNOWN_FAILURES=run (playwright.config.ts). A test that fails on a platform for several causes is in each
// cause's entry, as it fails there until all are fixed. The platforms are CI's, a project's name without its lane;
// the themes are CI's THEME choices, and a run without THEME gets the server's default, Marble from ZK 11 on.
const PLATFORMS = ["chrome", "edge", "firefox", "webkit", "ipad", "android"];
const THEMES = ["marble", "iceblue"];
function platformOf(project: string): string {
	return project.split("-")[0]; // chrome-a11y → chrome
}
type KnownFailure = { ticket: string; failsBecause: string; platforms: string[]; themes: string[]; tests: string[] };
const KNOWN_FAILURES = readKnownFailures();
function readKnownFailures(): KnownFailure[] {
	const file = "known-failures.json";
	let causes: KnownFailure[];
	try {
		causes = JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), "utf8"));
	} catch (e) {
		throw new Error(`${file}: ${(e as Error).message}`);
	}
	for (const { ticket, failsBecause, platforms, themes, tests } of causes) {
		if (
			typeof ticket !== "string" ||
			!failsBecause ||
			!Array.isArray(platforms) ||
			!Array.isArray(themes) ||
			!Array.isArray(tests)
		)
			throw new Error(
				`${file}: each entry needs ticket (empty until filed), failsBecause, platforms, themes and tests`,
			);
		for (const n of platforms)
			if (!PLATFORMS.includes(n)) throw new Error(`${file}: "${failsBecause}": no platform named "${n}"`);
		for (const n of themes)
			if (!THEMES.includes(n)) throw new Error(`${file}: "${failsBecause}": no theme named "${n}"`);
		const twice = tests.find((t, i) => tests.indexOf(t) !== i);
		if (twice) throw new Error(`${file}: "${failsBecause}": ${twice} is listed twice`);
	}
	return causes;
}

// --- Readings: ztl's reads, retried by expect ---

// A value read from the page: `await reading` reads it once, and `await expect(reading).toBe(3)` reads it again until
// the check passes, as expect does with a locator. It reads nothing until then, so a reading is always awaited or
// checked. The helpers below return one for each of ztl's reads.
class Reading<T> implements PromiseLike<T> {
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
function nChildren(widget: Locator): Reading<number> {
	return readElement(
		`nChildren(${widget})`,
		widget,
		(n, { found }) => ((found && n.ztlWidget) || zk.Widget.$(n))?.nChildren,
		undefined,
	);
}

// ztl's attr() on a widget: the widget's getter, attr(db, "value") calling getValue(). Check what the page shows
// instead where it shows it (toHaveValue on the input, toHaveText on a Label).
function attr(widget: Locator, name: string): Reading<any> {
	return readElement(
		`attr(${widget}, "${name}")`,
		widget,
		(n, { arg: name, found }) =>
			((found && n.ztlWidget) || zk.Widget.$(n))["get" + name[0].toUpperCase() + name.slice(1)](),
		name,
	);
}

// ztl's attr() on an element: a property path of the element. await expect(prop(row, "style.display")).toBe("");
function prop(element: Locator, path: string): Reading<any> {
	return readElement(
		`prop(${element}, "${path}")`,
		element,
		(n, { arg: path }) => path.split(".").reduce((o: any, key: string) => o?.[key], n),
		path,
	);
}

// ztl's css(): the element's computed style, by its CSS name, as jQuery's css() read it ("12px", "block"). A reading:
// const left = await css(win, "left"); parseInt(await css(inner, "margin-left")). A check is toHaveCSS.
function css(element: Locator, name: string): Reading<string> {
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
function measure(element: Locator, name: Measure): Reading<number> {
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
function hasVScrollbar(element: Locator): Reading<boolean> {
	return scrolls(element, true);
}

function hasHScrollbar(element: Locator): Reading<boolean> {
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
function evaluateWidget<R, A = undefined>(widget: Locator, fn: (w: any, arg: A) => R, arg?: A): Reading<Awaited<R>> {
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
async function expectEqualWithin(a: Tolerant, b: Tolerant, tolerance: number, message?: string): Promise<void> {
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
async function expectEqual<T>(a: T | Reading<T>, b: T | Reading<T>, message?: string): Promise<void> {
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

// --- Opening the page ---

// ztl's runZTL: runZTL() opens the test's own page, test2/<test name>.zul, and runZTL(zul) renders inline ZUL in
// zktest's ztl.zul. Either returns once ZK has built the page, and fails at once if the page is missing or the ZUL
// can't build.
async function runZTL(zscript?: string): Promise<void> {
	if (zscript === undefined) return openTestPage();
	const page = thePage();
	await page.goto("ztl.zul");
	// Only the test's timeout: the action timeout would fail a slow build. ZK sends all it has queued in one request
	// (cmd_0, cmd_1, …), so onZTLService needn't come first.
	const [reply] = await Promise.all([
		page.waitForResponse(
			(r) => /\/zkau/.test(r.url()) && /(?:^|&)cmd_\d+=onZTLService(?:&|$)/.test(r.request().postData() ?? ""),
			{ timeout: 0 },
		),
		page.evaluate((z) => zAu.send(new zk.Event(null, "onZTLService", z, 10)), zscript),
	]);
	// ZK's error alert, sent instead of the components
	const error = (await reply.text()).match(/\["alert",\["((?:[^"\\]|\\.)*)",null,null,true\]\]/);
	if (error) throw new Error(`The inline ZUL didn't build: ${JSON.parse(`"${error[1]}"`)}`);
	await zkSettled(page);
}

// The test's own page in zktest, test2/<test name>.zul (runZTL() with no ZUL).
async function openTestPage(): Promise<void> {
	const page = thePage();
	// the test's name, not the file's, so a copy of the spec under another file name opens the same page
	const url = `test2/${test.info().title}.zul`;
	const response = await page.goto(url);
	if (!response || response.status() >= 400)
		throw new Error(`${url} didn't open: HTTP ${response?.status() ?? "no response"}`);
	await page.waitForFunction(() => typeof zk === "undefined" || !(zk.mounting || zk.loading));
	await zkSettled(page);
}

// runZTL's and waitResponse's wait: zkIdle, then until ZK's short timers (countZKShortTimers) have run and ZK is idle
// again after what they did. A page that keeps starting them fails after `timeout` ms.
async function zkSettled(page: Page, timeout = 3_000): Promise<void> {
	await zkIdle(page);
	let deadline = Date.now() + timeout;
	for (;;) {
		let pending: string[];
		try {
			pending = await page.evaluate(() => (window as any).ztlShortTimers?.() ?? []);
		} catch (e) {
			// the page reloaded or moved on: wait for the new one, whose timers get their own time
			if (!navigated(e)) throw e;
			await zkIdle(page);
			deadline = Date.now() + timeout;
			continue;
		}
		if (!pending.length) return;
		if (Date.now() > deadline)
			throw new Error(
				`ZK kept starting short timers for ${timeout / 1000} s after building the page: ${pending.join("; ")}`,
			);
		await page
			.waitForFunction(() => !(window as any).ztlShortTimers?.().length, undefined, {
				timeout: Math.max(1, deadline - Date.now()),
				polling: 20,
			})
			.catch(() => {});
		await zkIdle(page);
	}
}

// --- Waiting for ZK ---

// Whether a page script failed because the page reloaded or moved on while it ran.
function navigated(e: unknown): boolean {
	return /Execution context was destroyed|because of a navigation/.test(String(e));
}

// Usually not needed: test what a user sees, and let Playwright wait for it
// (https://playwright.dev/docs/best-practices#test-user-visible-behavior).
// waitResponse waits until ZK has finished handling the last action: its reply applied, any animation done, the short
// timers ZK finishes its work on run (a redrawn Grid's fake scrollbar, built 200 ms after), and anything it was asked to
// log written to ZK's log. Use it only when nothing on the page shows that ZK is done, and
// the next step depends on it:
//   - the next check would also pass before the reply, e.g. it checks that something did not change, or that ZK
//     logged nothing, or
//   - the reply redraws the element the next action uses, or
//   - one of those timers changes the next step: on iOS, ZK ignores clicks for 500 ms after a drag; a Grid or Listbox
//     reports its scroll position 300 ms after a scroll, and a redraw before then undoes the scroll, or
//   - an animation leaves nothing to check when it ends.
async function waitResponse(): Promise<void> {
	await zkSettled(thePage());
}

// Fails after `timeout` ms, naming what ZK was still doing, rather than running into the test's timeout.
async function zkIdle(page: Page, timeout = 30_000): Promise<void> {
	// what keeps ZK busy, or "" when it is idle
	const busy = async (): Promise<string> => {
		try {
			return await page.evaluate(() => {
				if (typeof zAu === "undefined") return "";
				if (zk.mounting || zk.loading) return "ZK is still building the page";
				if (zAu.processing()) return "ZK is still applying a reply";
				if ((window as any).ztlLogWrites > 0) return "ZK is about to write a logged message";
				// a deferred event (onScrollPos) waits for the next request, so it doesn't count; nor does any event
				// while an error alert holds the requests back (zAu.disabledRequest) until it is closed
				if (!zAu.disabledRequest)
					for (const id in zk.Desktop.all) {
						const queued = zAu.getAuRequests(zk.Desktop.all[id]).filter((r: any) => !r.opts?.defer);
						if (queued.length) return `events are waiting to be sent: ${queued.map((r: any) => r.name).join(", ")}`;
					}
				if (jq.timers.length) return "a jQuery animation is running";
				const mobx = (window as any).mobx?._getGlobalState?.();
				return mobx?.isRunningReactions ? "MobX reactions are running" : "";
			});
		} catch (e) {
			// the last action made the page reload or move on: wait for the new page, then ask again
			if (!navigated(e)) throw e;
			await page.waitForLoadState("load");
			return "the page was loading";
		}
	};
	const deadline = Date.now() + timeout;
	// idle twice, 50 ms apart: fire() sends an event 38 ms after queuing it
	for (let streak = 0; ; ) {
		const reason = await busy();
		if (reason && Date.now() > deadline) throw new Error(`ZK didn't finish within ${timeout / 1000} s: ${reason}`);
		streak = reason ? 0 : streak + 1;
		if (streak === 2) return;
		await page.waitForTimeout(50);
	}
}

// --- The page ---

// The ZK theme the page is shown in, e.g. "iceblue". An IceBlue-only test skips other themes after opening its page:
// test.skip((await themeName()) !== "iceblue", "ignored on themes other than IceBlue");
async function themeName(): Promise<string> {
	return thePage().evaluate(() => zk.themeName);
}

// Resizes the page area and returns once ZK has refitted the page (phones and tablets refit only on rotation).
async function windowResizeTo(width: number, height: number): Promise<void> {
	const page = thePage();
	const size = page.viewportSize();
	const listens = await page.evaluate(() => {
		const w = window as any;
		w.__ztlAfterSize = 0;
		if (!w.__ztlAfterSizeHooked) {
			w.__ztlAfterSizeHooked = true;
			// zWatch.listen on a plain object is never called, so fire is wrapped
			const fire = w.zWatch.fire;
			w.zWatch.fire = function (name: string, org: unknown, ...rest: unknown[]) {
				const out = fire.call(this, name, org, ...rest);
				if (name === "afterSize" && org === w.zk.Desktop._dt) w.__ztlAfterSize++;
				return out;
			};
		}
		return !w.zk.mobile;
	});
	await page.setViewportSize({ width, height });
	if (listens && (size?.width !== width || size?.height !== height))
		await page.waitForFunction(() => (window as any).__ztlAfterSize > 0, undefined, { timeout: 5000 });
	await zkSettled(page);
}

// --- ZK's log ---

// ztl's getZKLog(): the text of ZK's log, trimmed, as a reading: await expect(getZKLog()).toBe("onOpen"), or
// toContain(…) for ztl's verifyContains. It reads "" until something is logged, so a check that the log stays empty,
// or doesn't contain something, passes at once: wait for what the step logs first, or put waitResponse() before it.
function getZKLog(): Reading<string> {
	const log = thePage().locator("#zk_log");
	return new Reading("getZKLog()", () =>
		log.evaluateAll((boxes) => (boxes[0] as HTMLTextAreaElement | undefined)?.value.trim() ?? ""),
	);
}

// ztl's closeZKLog(): removes ZK's log box once ZK has written what it was logging (waitResponse waits for that), so a
// later write doesn't bring it back. Removing it by script, not by its close button, leaves the focus and any open
// popup as they are. Nothing happens when there's no box.
async function closeZKLog(): Promise<void> {
	await waitResponse();
	await thePage().evaluate(() => document.getElementById("zk_logbox")?.remove());
}

// --- Leaving a field ---

// Blurs a field the way ztl's blur(x) did, once ZK has finished any mouse-down: after a click, ZK keeps the clicked
// widget as the current focus until a 0 ms timer clears zk._cfByMD, and a blur before that skips the commit (no
// onChange). ztl's slow steps always came after it. Use it for every blur. Given a widget whose input is inside it
// (a Datebox, a Combobox), it blurs the input that has the focus.
async function blurField(field: Locator): Promise<void> {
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
async function caretToLineStart(field: Locator): Promise<void> {
	await field.press(currentIsMac ? "Meta+ArrowLeft" : "Home");
}

async function caretToLineEnd(field: Locator): Promise<void> {
	await field.press(currentIsMac ? "Meta+ArrowRight" : "End");
}

// --- Scrolling ---

// Scrolls a widget with the mouse wheel to percent % of its scroll range, as ztl did, and waits until it's there.
// The wheel turns where the widget itself would take it: its middle, or, if something covers that (an open popup),
// the first free point of a 5 × 5 grid over it. horScroll can't scroll a Grid or Listbox with <frozen>: use
// nativeFrozenScroll.
function verScroll(widget: Locator, percent: number): Promise<void> {
	return scrollToPercent(widget, percent, true);
}

function horScroll(widget: Locator, percent: number): Promise<void> {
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
async function nativeFrozenScroll(widget: Locator, scrollLeft: number): Promise<void> {
	await widget
		.locator("zk=.z-frozen")
		.locator("zkn=scrollX")
		.evaluate((n, x) => {
			n.scrollLeft = x;
		}, scrollLeft);
}

// Scrolls a Grid or Listbox with <frozen> through Frozen's own scroll (_doScrollNow), as ztl's frozenScroll did, and
// waits for ZK, as waitResponse does. Pass the Scala's number.
async function frozenScroll(widget: Locator, to: number): Promise<void> {
	await widget.evaluate(
		(n: ZkElement, [to, found]) => ((found && n.ztlWidget) || zk.Widget.$(n)).frozen._doScrollNow(to),
		[to, widgetFound(widget)] as const,
	);
	await zkSettled(widget.page());
}

// --- The widget tree ---

// ztl's widget-tree steps, as locators on the child or sibling widget's element: let item = firstChild(listbox);
// item = nextSibling(item); A widget with no element of its own (a <script>) can't be stepped onto.
function firstChild(widget: Locator): Locator {
	return widget.locator("zkw=firstChild");
}

function lastChild(widget: Locator): Locator {
	return widget.locator("zkw=lastChild");
}

function nextSibling(widget: Locator): Locator {
	return widget.locator("zkw=nextSibling");
}

function previousSibling(widget: Locator): Locator {
	return widget.locator("zkw=previousSibling");
}

// --- Dragging ---

// Drags from `from` to `to`, both relative to the element's top-left. Fails if `from` is outside the element.
async function dragdropTo(element: Locator, from: Point, to: Point): Promise<void> {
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
async function dragAndDrop(element: Locator, by: Point): Promise<void> {
	const box = await element.boundingBox();
	if (!box) throw new Error(`dragAndDrop: ${element} has no box on the page (hidden or detached)`);
	const center = { x: box.width / 2, y: box.height / 2 };
	await dragdropTo(element, center, { x: center.x + by.x, y: center.y + by.y });
}

// --- Globals: installed when a spec imports `test` from here ---

const helpers = {
	nChildren,
	attr,
	prop,
	css,
	measure,
	hasVScrollbar,
	hasHScrollbar,
	evaluateWidget,
	expectEqualWithin,
	expectEqual,
	runZTL,
	waitResponse,
	themeName,
	windowResizeTo,
	getZKLog,
	closeZKLog,
	blurField,
	ignoreBrowsers,
	caretToLineStart,
	caretToLineEnd,
	verScroll,
	horScroll,
	nativeFrozenScroll,
	frozenScroll,
	firstChild,
	lastChild,
	nextSibling,
	previousSibling,
	dragdropTo,
	dragAndDrop,
};
Object.assign(globalThis, helpers);
declare global {
	var nChildren: typeof helpers.nChildren;
	var attr: typeof helpers.attr;
	var prop: typeof helpers.prop;
	var css: typeof helpers.css;
	var measure: typeof helpers.measure;
	var hasVScrollbar: typeof helpers.hasVScrollbar;
	var hasHScrollbar: typeof helpers.hasHScrollbar;
	var evaluateWidget: typeof helpers.evaluateWidget;
	var expectEqualWithin: typeof helpers.expectEqualWithin;
	var expectEqual: typeof helpers.expectEqual;
	var runZTL: typeof helpers.runZTL;
	var waitResponse: typeof helpers.waitResponse;
	var themeName: typeof helpers.themeName;
	var windowResizeTo: typeof helpers.windowResizeTo;
	var getZKLog: typeof helpers.getZKLog;
	var closeZKLog: typeof helpers.closeZKLog;
	var blurField: typeof helpers.blurField;
	var ignoreBrowsers: typeof helpers.ignoreBrowsers;
	var caretToLineStart: typeof helpers.caretToLineStart;
	var caretToLineEnd: typeof helpers.caretToLineEnd;
	var verScroll: typeof helpers.verScroll;
	var horScroll: typeof helpers.horScroll;
	var nativeFrozenScroll: typeof helpers.nativeFrozenScroll;
	var frozenScroll: typeof helpers.frozenScroll;
	var firstChild: typeof helpers.firstChild;
	var lastChild: typeof helpers.lastChild;
	var nextSibling: typeof helpers.nextSibling;
	var previousSibling: typeof helpers.previousSibling;
	var dragdropTo: typeof helpers.dragdropTo;
	var dragAndDrop: typeof helpers.dragAndDrop;
}
