import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1142Test.scala.
test("B60-ZK-1142", async ({ page }) => {
	await runZTL();
	const newMenu = page.locator("zk=.z-menu:contains(New)");
	const message = page.locator("zk=.z-messagebox-window @label");
	const strs = ["Document", "Spreadsheet", "Presentation"];
	for (const str of strs) {
		await page.locator("zk=@menu:contains(File)").click();
		await newMenu.click();
		await newMenu.hover();
		await page.locator(`zk=@menuitem:contains(${str})`).click();
		await expect(message, "should see alert message displayed").toHaveText(str);
		await page.locator("zk=@button").click(); // the message box's OK button
	}
});
