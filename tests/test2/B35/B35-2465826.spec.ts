import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2465826Test.scala.
test("B35-2465826", async ({ page }) => {
	await runZTL();
	const selected = page.locator("zk=.z-listitem-selected");
	// Click on second item
	const item = page.locator("zk=@listitem").nth(1);
	await item.click();
	await waitResponse(); // the read below must see the reply
	// Record the selected item text
	const itemText = await selected.textContent();
	expect(itemText, "The selection cannot be empty").not.toBe("");
	// Press enter key
	const focusElem = page.locator("zk=@listbox").locator("zkn=a"); // the Listbox's keyboard focus anchor
	await focusElem.press("Enter");
	// Verify that the messagebox is visible
	await expect(page.locator("zk=.z-messagebox-window"), "The Messagebox should be visible").toHaveCount(1);
	// Press enter key again
	await page.locator("zk=@button").press("Enter"); // the Messagebox's button
	// Verify that the selected item is the same as before
	await expect(selected, "The selected item changed").toHaveText(itemText!);
});
