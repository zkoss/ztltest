import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_2035Test.scala.
test("B65-ZK-2035", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-panel").locator("zkn=exp").click(); // its collapse button
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error"), "should not see error message").toHaveCount(0);
});
