import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3974Test.scala.
test("B85-ZK-3974", async ({ page }) => {
	await runZTL();
	for (let i = 0; i <= 1; i++) await page.locator("zk=.z-spinner-down").click();
	await expect(page.locator("zk=.z-spinner-input")).toHaveValue("1");
});
