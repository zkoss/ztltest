import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2519Test.scala.
test("B70-ZK-2519", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-button:contains(change)").click();
	await expect(page.locator("zk=.z-label:contains(tag Label)").last()).toBeAttached(); // "tag Label", in the caption
	await page.locator("zk=.z-button:contains(hide)").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
