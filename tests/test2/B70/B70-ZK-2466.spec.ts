import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2466Test.scala.
test("B70-ZK-2466", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-button").click();
	await expect(page.locator("zk=.z-column-content").first()).toHaveText("AAA");
});
