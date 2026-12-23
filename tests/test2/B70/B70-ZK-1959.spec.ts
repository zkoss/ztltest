import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_1959Test.scala.
test("B70-ZK-1959", async ({ page }) => {
	await runZTL();
	const left = page.locator("zk=.z-tabbox").locator("zkn=left"); // its left scroll arrow
	const h = await measure(left, "height");
	await page.locator("zk=.z-button").click();
	await expect(page.locator("zk=.z-tab")).toHaveCount(4); // the click's change has arrived
	await expect(measure(left, "height"), "the height of arrow should not change").toBe(h);
});
