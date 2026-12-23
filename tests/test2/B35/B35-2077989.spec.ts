import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2077989Test.scala.
test("B35-2077989", async ({ page }) => {
	await runZTL();
	await expect(page.locator("zk=$win")).toBeVisible();
	await page.locator("zk=$hidebtn").click();
	await expect(page.locator("zk=$win")).toBeHidden();
});
