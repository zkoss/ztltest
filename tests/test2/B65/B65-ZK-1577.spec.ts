import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1577Test.scala.
test("B65-ZK-1577", async ({ page }) => {
	await runZTL();
	await expect(
		page.locator("zk=.z-window:eq(0) .z-hlayout-inner[style*=padding-right]").first(),
		"Should see gap between each groupbox.",
	).toBeAttached();
	await expect(
		page.locator("zk=.z-window:eq(1) .z-vlayout-inner[style*=padding-bottom]").first(),
		"Should see gap between each groupbox.",
	).toBeAttached();
});
