import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3578Test.scala.
test("B85-ZK-3578", async ({ page }) => {
	await runZTL();
	const columns = page.locator("zk=.z-columns:visible:eq(0)").locator(":scope > *");
	const len = await columns.count();
	const toggle = page.locator("zk=$toggle");
	await toggle.click();
	await expect(page.locator("zk=@grid")).toBeHidden(); // the click's change has arrived
	await toggle.click();
	await expect(columns, "The number of columns should be the same").toHaveCount(len);
});
