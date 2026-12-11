import { defineConfig } from "@playwright/test";
import type { Platform, Scrollbars } from "./lib/ztl";

// The zktest server the tests run against, as TestCafe's http://localhost:8080/zktest/. ZTL_URL overrides it.
const ZTL_URL = process.env.ZTL_URL ?? "http://localhost:8080/zktest/";

// One project per browser, e.g. `--project=firefox`. The ztl tests have always run in a maximized window, and a few
// need one that large. Playwright can't maximize, so each desktop browser gets a fixed viewport of that size.
const ENGINES = {
	chrome: { browserName: "chromium" as const, channel: "chrome", viewport: { width: 1920, height: 1080 } },
	edge: { browserName: "chromium" as const, channel: "msedge", viewport: { width: 1920, height: 1080 } },
	firefox: { browserName: "firefox" as const, viewport: { width: 1920, height: 1080 } },
	webkit: { browserName: "webkit" as const, viewport: { width: 1920, height: 1080 } },
	// Measured in ztl-ios-testcafe's iPad simulator (Safari 18.1). Its Safari sends a Mac user agent and ZK tells the
	// iPad by touch (ZK-4451); Playwright's iPad presets send an old iPad agent, which takes ZK's other path.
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

// The scrollbar style every project gets (lib/ztl.ts): SCROLLBARS=overlay|classic|system, default system.
const scrollbars = (process.env.SCROLLBARS ?? "system") as Scrollbars;
// The ZK theme every project gets (lib/ztl.ts): THEME=iceblue, say; unset, the server's default.
const theme = process.env.THEME || undefined;

// A11Y_URL and NO_A11Y_URL (a pair of servers, with and without za11y, as CI runs them) replace the
// default projects with `<engine>-a11y` and `<engine>-noa11y`.
const LANES = Object.entries({ a11y: process.env.A11Y_URL, noa11y: process.env.NO_A11Y_URL }).filter(([, url]) => url);
const PAIRED = LANES.flatMap(([lane, url]) =>
	Object.entries(ENGINES).map(([engine, use]) => ({ name: `${engine}-${lane}`, use: { ...use, baseURL: url } })),
);
const DEFAULT = Object.entries(ENGINES).map(([engine, use]) => ({ name: engine, use: { ...use, baseURL: ZTL_URL } }));

// ANDROID_SERIAL=<device>[,<device>…] runs the tests in real Chrome on those adb devices instead, each worker on one
// of them (lib/ztl.ts): `android`, or `android-a11y` and `android-noa11y` with A11Y_URL and NO_A11Y_URL.
const ANDROID_SERIALS = process.env.ANDROID_SERIAL?.split(",").filter(Boolean) ?? [];
const PHONE = { isMobile: true, hasTouch: true, platform: "android" as const };
const ANDROID = LANES.length
	? LANES.map(([lane, url]) => ({ name: `android-${lane}`, use: { ...PHONE, baseURL: url } }))
	: [{ name: "android", use: { ...PHONE, baseURL: ZTL_URL } }];

// known-failures.json lists the tests known to fail on a platform in a theme, and lib/ztl.ts skips them there. A run
// that picks its tests with --grep (CI's GREP) runs the known failures it picks, so a fix can be checked;
// KNOWN_FAILURES=run runs all.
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
	// On CI a test that fails is retried, and one that passes on a retry is reported as flaky, not passed.
	// Start at 3 and lower it as flaky tests are fixed. Local runs don't retry.
	retries: process.env.CI ? 3 : 0,
	reporter: [["list"], ["json", { outputFile: "results/last-run.json" }]],
	outputDir: "results/artifacts",
	// Recording a trace adds about a fifth to a test's time, so only a retry records one. Local runs don't retry: to
	// keep the trace of a failure, pass --trace=retain-on-failure.
	// A click on an element that can't take it (hidden, covered, pointer-events: none) fails after 10 s instead of
	// waiting for the 60 s test timeout.
	use: { trace: "on-first-retry", screenshot: "only-on-failure", actionTimeout: 10_000, scrollbars, theme },
	projects: ANDROID_SERIALS.length ? ANDROID : LANES.length ? PAIRED : DEFAULT,
});
