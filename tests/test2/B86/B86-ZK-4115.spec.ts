import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_4115Test.scala.
test("B86-ZK-4115", async ({ page }) => {
	await runZTL();
	await windowResizeTo(600, 800);
	const listbox = page.locator("zk=.z-listbox");
	await nativeFrozenScroll(listbox, 100);
	await nativeFrozenScroll(listbox, 0);
	await windowResizeTo(800, 800);
	const headers = page.locator("zk=.z-listheader");
	const w1 = await measure(headers.nth(0), "outerWidth");
	const w2 = await measure(headers.nth(1), "outerWidth");
	const w3 = await measure(headers.nth(2), "outerWidth");
	await nativeFrozenScroll(listbox, 100);
	await waitResponse(); // the frozen scroll takes effect on a timer, and the scroll back must come after it
	await nativeFrozenScroll(listbox, 0);
	await waitResponse(); // the frozen scroll takes effect on a timer, and the checks below must see it
	await expectEqualWithin(w1, measure(headers.nth(0), "outerWidth"), 2);
	await expectEqualWithin(w2, measure(headers.nth(1), "outerWidth"), 2);
	await expectEqualWithin(w3, measure(headers.nth(2), "outerWidth"), 2);
});
