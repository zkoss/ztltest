import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2208873Test.scala.
test("B30-2208873", async ({ page }) => {
	await runZTL();
	// Verifying each of the cells
	await expect(page.locator("zk=.z-listcell"), "Items should be visible").toHaveCount(4);
});
