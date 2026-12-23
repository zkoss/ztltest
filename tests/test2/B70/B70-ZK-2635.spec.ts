import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2635Test.scala.
ignoreBrowsers("ios,android");
test("B70-ZK-2635", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-nav a").first().hover(); // the "Get Started" nav's icon
	const navPopup = page.locator("zk=.z-nav-popup"); // the nav's popup
	const left = await css(navPopup, "left");
	// In IE9, if we don't mouse over before and after, the menu would be closed
	const firstItem = page.locator("zk=.z-navitem a").first(); // "One"
	await firstItem.hover();
	await firstItem.click();
	await firstItem.hover();
	await expect(navPopup).toHaveCSS("left", left);
});
