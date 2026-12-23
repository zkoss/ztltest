import { test as base, selectors } from "@playwright/test";
import type { BrowserContext, TestInfo } from "@playwright/test";
import type { AndroidDevice } from "playwright";
import { execFileSync } from "child_process";
import { setCurrentIsMac, setCurrentPage } from "./current-test";
import { KNOWN_FAILURES, platformOf } from "./known-failures";
import { registerZkSelectors } from "./selectors";
import { countZKLogWrites, countZKShortTimers } from "./waiting";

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

// --- Fixtures ---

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
			setCurrentPage(page);
			setCurrentIsMac(isMac);
			await use();
			setCurrentPage(undefined);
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
export function ignoreBrowsers(list: string, why?: string): void {
	const names = list.split(",").map((n) => n.trim());
	for (const n of names) if (!IGNORED[n]) throw new Error(`ignoreBrowsers("${list}"): no browser named "${n}"`);
	const shown = names.map((n) => IGNORED[n].name);
	const reason = why ?? `ignored on ${shown.length > 1 ? `${shown.slice(0, -1).join(", ")} and ${shown.at(-1)}` : shown[0]}`;
	test.skip(({ browserName, channel, platform }) => names.some((n) => IGNORED[n].skips({ browserName, channel, platform })), reason);
}
