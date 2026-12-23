import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1918Test.scala.
test("B65-ZK-1918", async ({ page }) => {
	await runZTL();
	await expect(page.locator("zk=.z-window-modal"), "no exception").toHaveCount(0);
});
