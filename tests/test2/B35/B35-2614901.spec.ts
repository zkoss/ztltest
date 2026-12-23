import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2614901Test.scala.
test("B35-2614901", async ({ page }) => {
	await runZTL();
	// Click on Project menu
	await page.locator("zk=.z-menu").first().click();
	// the Project popup's keyboard focus anchor
	const focusElement = page.locator("zk=.z-menupopup").first().locator("zkn=a");
	// Scroll up and down on the menu
	await focusElement.press("ArrowDown");
	// Scroll up and down on the menu
	await focusElement.press("ArrowDown");
	// Scroll up and down on the menu
	await focusElement.press("ArrowDown");
	// Scroll up and down on the menu
	await focusElement.press("ArrowUp");
	// Scroll up and down on the menu
	await focusElement.press("ArrowUp");
	// Verify the correct selected item
	await expect(page.locator("zk=.z-menuitem-focus"), "The selected item should be 'New'").toContainText("New");
});
