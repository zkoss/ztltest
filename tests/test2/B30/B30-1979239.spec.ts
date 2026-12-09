import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1979239Test.scala.
ignoreBrowsers("ios,android");
test("B30-1979239", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-menu").locator("zkn=a").hover(); // its link
	await page.locator("zk=.z-menuitem").hover();
	await expect(page.locator("zk=.z-popup")).toHaveCount(1);
	await expect(page.locator("zk=.z-popup")).toBeVisible();
});
