import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1911864Test.scala.
test("B30-1911864", async ({ page }) => {
	await runZTL();
	// Get Combobox button
	await page.locator("zk=.z-combobox").locator("zkn=btn").click();
	// Verify First item of dropdown exists
	// and visible, => dropdown appears
	const item0 = page.locator("zk=.z-comboitem").first();
	await expect(item0).toBeVisible();
	await expect(item0).toContainText("male");
});
