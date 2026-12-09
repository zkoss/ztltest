import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B96/B96_ZK_4929Test.scala.
ignoreBrowsers("ff");
test("B96-ZK-4929", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-bandbox-button").click();
	await page.waitForTimeout(1200); // the page's 1 s interval must send its key while the popup is open
	await expect(page.locator("zk=.z-bandbox-popup"), "bandpopup shall not closed with keyCode 0").toBeVisible();
});
