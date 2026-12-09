import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3283951Test.scala.
test("B50-3283951", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button:eq(0)").click();
	await expect(page.locator("zk=$titem")).toContainClass("z-treerow-selected");
	await page.locator("zk=@button:eq(1)").click();
	const alert = page.locator('zk=@window[title="ZK Test"]'); // ZK's alert
	await expect(alert.locator("zk=@label")).toContainText("<Treeitem");
});
