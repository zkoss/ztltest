import { defineConfig } from "@playwright/test";
import type { Platform, Scrollbars } from "./lib/ztl";

const ZTL_URL = process.env.ZTL_URL ?? "http://localhost:8080/zktest/";

// The tests have always run in a maximized window, and a few need one that large. Playwright can't maximize, so each
// desktop browser gets a viewport of that size.
const ENGINES = {
	chrome: { browserName: "chromium" as const, channel: "chrome", viewport: { width: 1920, height: 1080 } },
	edge: { browserName: "chromium" as const, channel: "msedge", viewport: { width: 1920, height: 1080 } },
	firefox: { browserName: "firefox" as const, viewport: { width: 1920, height: 1080 } },
	webkit: { browserName: "webkit" as const, viewport: { width: 1920, height: 1080 } },
	// Measured in an iPad simulator (Safari 18.1). Its Safari sends a Mac user agent and ZK tells the iPad by touch
	// (ZK-4451); Playwright's iPad presets send an old iPad agent, which takes ZK's other path.
	// isMobile stays off: it would lay out ZK's pages, which have no viewport meta tag, 980 wide.
	ipad: {
		browserName: "webkit" as const,
		viewport: { width: 820, height: 1073 },
		screen: { width: 820, height: 1180 },
		deviceScaleFactor: 2,
		hasTouch: true,
		touchPoints: 5,
		windowOrientation: 0,
		platform: "ios" as const,
	},
};

// overlay, classic or system (lib/fixtures.ts)
const scrollbars = (process.env.SCROLLBARS ?? "system") as Scrollbars;
const theme = process.env.THEME || undefined;

// A11Y_URL and NO_A11Y_URL (a pair of servers, with and without za11y, as CI runs them) replace the
// default projects with `<engine>-a11y` and `<engine>-noa11y`.
const LANES = Object.entries({ a11y: process.env.A11Y_URL, noa11y: process.env.NO_A11Y_URL }).filter(([, url]) => url);
const PAIRED = LANES.flatMap(([lane, url]) =>
	Object.entries(ENGINES).map(([engine, use]) => ({ name: `${engine}-${lane}`, use: { ...use, baseURL: url } })),
);
const DEFAULT = Object.entries(ENGINES).map(([engine, use]) => ({ name: engine, use: { ...use, baseURL: ZTL_URL } }));

// ANDROID_SERIAL=<device>[,<device>…] runs the tests in real Chrome on those adb devices instead, each worker on one
// of them (lib/fixtures.ts): `android`, or `android-a11y` and `android-noa11y` with A11Y_URL and NO_A11Y_URL.
const ANDROID_SERIALS = process.env.ANDROID_SERIAL?.split(",").filter(Boolean) ?? [];
const PHONE = { isMobile: true, hasTouch: true, platform: "android" as const };
const ANDROID = LANES.length
	? LANES.map(([lane, url]) => ({ name: `android-${lane}`, use: { ...PHONE, baseURL: url } }))
	: [{ name: "android", use: { ...PHONE, baseURL: ZTL_URL } }];

// A run that picks its tests with --grep also runs the known failures it picks, so a fix can be checked.
if (process.argv.some((a) => a === "-g" || a === "--grep" || a.startsWith("--grep=")))
	process.env.KNOWN_FAILURES ??= "run";

export default defineConfig<
	{ scrollbars: Scrollbars; touchPoints: number; windowOrientation: number | undefined; theme: string | undefined },
	{ platform: Platform }
>({
	testDir: "tests",
	timeout: 60_000,
	// TestCafe's default assertion timeout, which the ztl tests ran with.
	expect: { timeout: 3_000 },
	workers: 1,
	retries: process.env.CI ? 2 : 0,
	reporter: [["list"], ["json", { outputFile: "results/last-run.json" }]],
	outputDir: "results/artifacts",
	// Recording a trace adds about a fifth to a test's time, so only a retry records one. Local runs don't retry: to
	// keep the trace of a failure, pass --trace=retain-on-failure.
	// Without actionTimeout, a click on a hidden or covered element would wait for the whole 60 s test timeout.
	use: { trace: "on-first-retry", screenshot: "only-on-failure", actionTimeout: 10_000, scrollbars, theme },
	projects: ANDROID_SERIALS.length ? ANDROID : LANES.length ? PAIRED : DEFAULT,
});
