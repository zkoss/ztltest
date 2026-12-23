import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1768Test.scala.
test("B65-ZK-1768", async ({ page }) => {
	await runZTL();
	const item2 = page.locator("zk=.z-row:contains(Item 2) input");
	const show = page.locator("zk=.z-button:contains(Show Index)");
	await item2.check();
	await show.click();
	await expect(page.locator("zk=.z-label:contains(index: 1)")).toHaveCount(1);

	await page.locator("zk=.z-button:contains(Replace Model)").click();
	await show.click();
	await expect(page.locator("zk=.z-label:contains(index: -1)")).toHaveCount(1);

	await item2.check();
	await show.click();
	await expect(page.locator("zk=.z-label:contains(index: 1)")).toHaveCount(1);
});
