import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_798_treeTest.scala.
test("B50-ZK-798-tree", async ({ page }) => {
	await runZTL();
	const scroller = page.locator("html"); // the page's scrolling element

	// simulate user scroll action
	await page.mouse.wheel(0, 4000);
	await page.locator("zk=.z-treerow:contains(199)").click();
	await page.locator("zk=.z-button:contains(invalidate)").click();
	await waitResponse(); // the check below must see the reply
	await expect(
		measure(scroller, "scrollTop"),
		"The scrollTop shouldn't move to first listitem after click the button.",
	).not.toBe(0);
});
