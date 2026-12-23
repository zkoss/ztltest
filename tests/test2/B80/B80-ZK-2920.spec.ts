import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_2920Test.scala.
test("B80-ZK-2920", async ({ page }) => {
	await runZTL();
	const button = page.locator("zk=button");
	const searchpopup = page.locator("zk=$searchpopup");
	// open chosenbox
	await button.click();
	const chosenbox = page.locator("zk=.z-chosenbox-input");
	// focus on the input of chosenbox
	await chosenbox.first().click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	// make sure chosenbox is empty at first
	await expect(page.locator("zk=.z-chosenbox-item")).toHaveCount(0);
	// select the first option from the chosenbox popup
	await page.locator("zk=.z-chosenbox-option").first().click();
	// make sure one item is selected
	await expect(page.locator("zk=.z-chosenbox-item")).toHaveCount(1);
	// click else where to close the chosenbox
	await page.locator("zk=.z-window-header").click();
	await expect(searchpopup).toBeHidden(); // the popup has closed
	// open the chosenbox again
	await button.click();
	await expect(searchpopup).toBeVisible(); // the popup has opened
	// make sure the item is still selected
	await expect(page.locator("zk=.z-chosenbox-item")).toHaveCount(1);
});
