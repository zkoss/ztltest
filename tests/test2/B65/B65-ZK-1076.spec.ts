import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1076Test.scala.
test("B65-ZK-1076", async ({ page }) => {
	await runZTL();
	const btn = page.locator("zk=$btn");
	const combobox = page.locator("zk=.z-tabpanel[style!=none] .z-combobox");
	await btn.click();

	await expect(combobox, "should see the combobox is shown").toHaveCount(1);

	await page.locator("zk=$tab1").click();
	await btn.click();

	await expect(combobox, "should see the combobox is shown").toHaveCount(1);
});
