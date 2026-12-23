import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2978Test.scala.
test("B70-ZK-2978", async ({ page }) => {
	await runZTL();
	const groupboxCaption = page.locator("zk=.z-caption");
	await groupboxCaption.nth(1).click();
	await groupboxCaption.nth(0).click();
	await waitResponse(); // the check below must see the scrollbar ZK syncs when the slide has finished

	const container = page.locator("zk=.menuGroupboxContainer div").first(); // the west's scrolling area
	await expect(hasVScrollbar(container)).toBe(true);
});
