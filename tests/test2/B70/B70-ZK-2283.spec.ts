import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2283Test.scala.
test("B70-ZK-2283", async ({ page }) => {
	await runZTL();
	const input = page.locator("zk=.z-combobox-input");
	await input.click();
	// typed slowly, as the page asks: each key's reply comes before the next key
	await input.pressSequentially("a");
	await page.waitForTimeout(500);
	await input.pressSequentially("b");
	await page.waitForTimeout(500);
	await input.press("Backspace");
	await page.waitForTimeout(500);
	await input.pressSequentially("a");
	await page.waitForTimeout(500);
	await waitResponse(); // the check below must see the reply to the last key
	const suggestion = page.locator("zk=.z-comboitem-selected .z-comboitem-text").nth(0);
	await expect(prop(suggestion, "innerHTML"), "Suggestion fail. Can't match the typing.").toContain("aba");
});
