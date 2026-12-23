import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3267Test.scala.
test("B80-ZK-3267", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@combobox").click();
	const input = page.locator("zk=.z-combobox-input");
	// The Combobox is disabled, and fill() waits for an enabled input: the keys a user would type.
	await input.pressSequentially("a");
	await blurField(input);
	await waitResponse(); // the check below must see a popup the keys would open
	await expect(page.locator("zk=.z-combobox-popup")).toHaveCount(0);
});
