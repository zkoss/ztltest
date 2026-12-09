import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/userguide/form/Z_Userguide_PopupTest.scala.
ignoreBrowsers("ios,android");
test("Z-Userguide-Popup", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@image:eq(0)").hover(); // the "To" row's question mark
	await expect(page.locator("zk=$mail")).toBeVisible();
	await page.locator("zk=$view").locator("zk=@textbox").first().click(); // the "To" field
	await expect(page.locator("zk=$mail")).toBeHidden();

	await page.locator("zk=@image:eq(1)").click(); // the "Subject" row's question mark
	await expect(page.locator("zk=$title")).toBeVisible();
});
