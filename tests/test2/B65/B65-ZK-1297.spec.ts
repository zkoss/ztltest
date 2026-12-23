import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1297Test.scala.
test("B65-ZK-1297", async ({ page }) => {
	await runZTL();
	const listbox = page.locator("zk=@listbox");
	// 1. Click "Add" button, the height of listbox should not change a lot.
	const height = await measure(listbox, "height");
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=@listitem")).toBeVisible(); // the click's change has arrived
	await expectEqualWithin(height, measure(listbox, "height"), 10);
});
