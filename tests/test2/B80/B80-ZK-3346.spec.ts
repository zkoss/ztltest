import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3346Test.scala.
test("B80-ZK-3346", async ({ page }) => {
	await runZTL();
	const buttons = page.locator("zk=.z-button");
	const popup = page.locator("zk=.z-popup:eq(0)");
	await buttons.nth(0).click(); // "Popup"
	await expect(popup).toBeVisible();
	await page.locator("zk=.z-label").nth(2).click(); // the "click a div:" text
	await expect(popup).toBeHidden();

	await buttons.nth(0).click();
	await expect(popup).toBeVisible();
	await buttons.nth(2).click(); // "click a button"
	await expect(popup).toBeHidden();

	await buttons.nth(0).click();
	await expect(popup).toBeVisible();
	await page.locator("zk=.z-textbox").click();
	await expect(popup).toBeHidden();

	await buttons.nth(0).click();
	await expect(popup).toBeVisible();
	await page.locator("zk=.z-div").click();
	await expect(popup).toBeHidden();

	await buttons.nth(0).click();
	await expect(popup).toBeVisible();
	// a point outside the popup that every viewport shows
	await page.locator("body").click({ position: { x: 5, y: 5 } });
	await expect(popup).toBeHidden();
});
