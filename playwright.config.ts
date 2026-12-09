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
	// The iOS CI job runs Safari 18.1 on an iPad (10th generation) simulator. In its default desktop mode iPadOS Safari
	// sends a Mac user agent, and ZK recognises an iPad by MacIntel plus touch (ZK-4451). So this keeps WebKit's own
	// Mac user agent and turns touch on, instead of using Playwright's iPad presets, whose old "iPad; CPU OS 12_2"
	// agent takes ZK's other detection path. Measured in that simulator: an 820×1073 layout viewport at scale 1.
	// isMobile stays off: it would lay out a page without a viewport meta tag, as ZK's pages are, 980 wide.
	ipad: {
		browserName: "webkit" as const,
		viewport: { width: 820, height: 1073 },
		deviceScaleFactor: 2,
		hasTouch: true,
		touchPoints: 5,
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

export default defineConfig<
	{ scrollbars: Scrollbars; touchPoints: number; theme: string | undefined },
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
	projects: LANES.length ? PAIRED : DEFAULT,
});
