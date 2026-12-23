import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B96/B96_ZK_4707Test.scala.
ignoreBrowsers("chrome,safari,edge");
test("B96-ZK-4707", async ({ page }) => {
	await runZTL();
	await page.locator("zk=$tb").click();
	await page.locator("zk=$item").click();
	await waitResponse(); // the check below must see the reply: the main popup passes it before the click
	await expect(
		page.locator("zk=.z-menupopup").filter({ visible: true }).first(),
		"2nd popup should be visible",
	).toBeVisible();
});
