import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B95/B95_ZK_4588Test.scala.
ignoreBrowsers("chrome,ff,safari");
test("B95-ZK-4588", async ({ page }) => {
	await runZTL();
	const input = page.locator("zk=.z-combobox-input");
	await input.click();
	await input.pressSequentially("a");
	await expect(input).toHaveValue("abacus"); // the key's reply has arrived
	// typed slowly, as the page asks: each key's reply comes before the next key
	await input.pressSequentially("b");
	await page.waitForTimeout(500);
	await input.press("Backspace");
	await page.waitForTimeout(500);
	await input.pressSequentially("a");
	await expect(page.locator("zk=@comboitem")).toHaveCount(3); // the key's reply has arrived

	await expect(input).toHaveValue("abacus");
	await expect(prop(input, "selectionStart")).toBe(3);
	await expect(prop(input, "selectionEnd")).toBe(6);
});
