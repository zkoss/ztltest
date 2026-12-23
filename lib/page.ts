import { thePage } from "./current-test";
import { test } from "./fixtures";
import { Reading } from "./readings";
import { waitResponse, zkSettled } from "./waiting";

declare const zAu: any, zk: any;

// --- Opening the page ---

// ztl's runZTL: runZTL() opens the test's own page, test2/<test name>.zul, and runZTL(zul) renders inline ZUL in
// zktest's ztl.zul. Either returns once ZK has built the page, and fails at once if the page is missing or the ZUL
// can't build.
export async function runZTL(zscript?: string): Promise<void> {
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

// --- The page ---

// The ZK theme the page is shown in, e.g. "iceblue". An IceBlue-only test skips other themes after opening its page:
// test.skip((await themeName()) !== "iceblue", "ignored on themes other than IceBlue");
export async function themeName(): Promise<string> {
	return thePage().evaluate(() => zk.themeName);
}

// Resizes the page area and returns once ZK has refitted the page (phones and tablets refit only on rotation).
export async function windowResizeTo(width: number, height: number): Promise<void> {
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
export function getZKLog(): Reading<string> {
	const log = thePage().locator("#zk_log");
	return new Reading("getZKLog()", () =>
		log.evaluateAll((boxes) => (boxes[0] as HTMLTextAreaElement | undefined)?.value.trim() ?? ""),
	);
}

// ztl's closeZKLog(): removes ZK's log box once ZK has written what it was logging (waitResponse waits for that), so a
// later write doesn't bring it back. Removing it by script, not by its close button, leaves the focus and any open
// popup as they are. Nothing happens when there's no box.
export async function closeZKLog(): Promise<void> {
	await waitResponse();
	await thePage().evaluate(() => document.getElementById("zk_logbox")?.remove());
}
