import type { Page } from "@playwright/test";
import { thePage } from "./current-test";

declare const zAu: any, zk: any, jq: any;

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
export async function waitResponse(): Promise<void> {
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

// runZTL's and waitResponse's wait: zkIdle, then until ZK's short timers (countZKShortTimers) have run and ZK is idle
// again after what they did. A page that keeps starting them fails after `timeout` ms.
export async function zkSettled(page: Page, timeout = 3_000): Promise<void> {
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

// zk.log() writes its message 300 ms later (zk.ts). This counts the messages not written yet, for zkIdle: ZK
// assigns window.zk once zk.log exists, and a timer set after ZK's, with the same delay, runs after it. It also keeps
// zk.startProcessing's timer out of countZKShortTimers: that timer only shows "Processing..." while a request runs,
// which zkIdle waits for, and ZK never clears the first request's.
export function countZKLogWrites(): void {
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
export function countZKShortTimers(): void {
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
