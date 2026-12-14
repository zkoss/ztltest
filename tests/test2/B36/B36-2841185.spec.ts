import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2841185Test.scala.
test("B36-2841185", async ({ page }) => {
	await runZTL();
	const input = page.locator("zk=.z-paging-input");
	// Click paging field
	await input.click();
	// the click can leave the caret before the "1"; the Backspace below must start after it
	await caretToLineEnd(input);

	// Remove the value '1'
	await input.press("Backspace");

	// Insert value '2'
	await input.pressSequentially("2");

	// Press Enter key
	await input.press("Enter");
	await expect(page.locator("zk=@row").first()).toHaveText("data_20"); // the key's change has arrived

	// Verify that the grid exists
	await expect(page.locator("zk=.z-grid"), "The grid should be visible").toBeVisible();
});
