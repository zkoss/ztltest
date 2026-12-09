import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_2105Test.scala.
test("B65-ZK-2105", async ({ page }) => {
	await runZTL();
	const msg = page.locator("zk=.z-label:eq(1)"); // the label below the button
	await page.locator("zk=$startLongOp").click();
	await expect(msg, "Should see true.").toHaveText("true", { timeout: 5_500 + 2_000 });
});
