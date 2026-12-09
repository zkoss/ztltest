import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_812Test.scala.
test("B50-ZK-812", async ({ page }) => {
	await runZTL();
	await expect(page.locator("zk=.z-window-modal"), "should not see java error.").toHaveCount(0);
});
