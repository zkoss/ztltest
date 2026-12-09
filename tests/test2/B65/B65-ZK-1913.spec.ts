import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1913Test.scala.
test("B65-ZK-1913", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-button").click();
	await expect(page.locator("zk=.z-label:contains(true)"), "it will show true.").toHaveCount(2);
});
