import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1338Test.scala.
test("B60-ZK-1338", async ({ page }) => {
	await runZTL();
	await expect(page.locator("zk=$mainWin"), "Window should be there!").toHaveCount(1, { timeout: 5_000 + 2_000 });
	await page.locator("zk=@button").click({ position: { x: 2, y: 2 } }); // ZK's log covers its middle
});
