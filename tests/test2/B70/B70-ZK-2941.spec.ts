import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2941Test.scala.
ignoreBrowsers("ios,android");
test("B70-ZK-2941", async ({ page }) => {
	await runZTL();
	const combobutton = page.locator("zk=@combobutton");
	const alertButton = page.locator('zk=@window[title="ZK Test"]').locator("zk=@button"); // ZK's alert's button

	await page.locator("zk=$btn").focus();

	await page.keyboard.press("Tab");
	await expect(combobutton).toBeFocused();

	await page.keyboard.press("Enter");
	await expect(alertButton).toBeFocused(); // the alert has opened
	await page.keyboard.press("Enter");
	await expect(combobutton).toBeFocused();

	await page.keyboard.press("Space");
	await expect(alertButton).toBeFocused(); // the alert has opened
	await page.keyboard.press("Enter");
	await expect(combobutton).toBeFocused();

	await page.keyboard.press("ArrowDown");

	const menupopup = page.locator("zk=.z-menupopup").first();
	await expect(menupopup).toBeVisible();
	await page.locator("zk=@combobutton:eq(0)").press("Escape");
	await expect(menupopup).toBeHidden();
});
