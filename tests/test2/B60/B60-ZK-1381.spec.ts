import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1381Test.scala.
test("B60-ZK-1381", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-button:contains(Show Busy)").click();
	await expect(page.locator("zk=.z-apply-mask"), "should not be able to edit textbox inside grid").toHaveCSS(
		"display",
		"block",
	);
});
