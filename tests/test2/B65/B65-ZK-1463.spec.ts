import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1463Test.scala.
test("B65-ZK-1463", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button:contains(1)").click();

	const btn = page.locator("zk=@button:contains(Save)");
	await expect(btn, "should be enabled").toBeEnabled();
	await btn.click();
	// the page's outer window
	await expect(page.locator("zk=@window").first(), "should be click-able").toBeVisible();
});
