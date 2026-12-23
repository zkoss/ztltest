import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_2691Test.scala.
test("B80-ZK-2691", async ({ page }) => {
	await runZTL();
	const chosenbox = page.locator("zk=.z-chosenbox");
	const options = page.locator("zk=.z-chosenbox-option:visible");
	// open the chosenbox menu
	await chosenbox.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	// select "Item 2"
	await options.nth(1).click();
	// open the chosenbox menu again
	await chosenbox.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	// select "Item 11"
	await options.nth(8).click();
	// open the chosenbox menu again
	await chosenbox.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	// select "Item 22"
	await options.nth(18).click();
	// make sure selected options are rendered correctly
	const expected = ["item0", "item121", "item10", "item2", "item11", "item22"];
	const items = page.locator("zk=.z-chosenbox-item-content");
	for (let i = 0; i <= 5; i++) {
		await expect(items.nth(i)).toHaveText(expected[i]);
	}
	// click the invalidate button
	await page.locator("zk=button").click();
	await waitResponse(); // the checks below must see the reply
	// check again
	for (let i = 0; i <= 5; i++) {
		await expect(items.nth(i)).toHaveText(expected[i]);
	}
});
