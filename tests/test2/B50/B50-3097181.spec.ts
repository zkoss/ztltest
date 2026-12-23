import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3097181Test.scala.
ignoreBrowsers("ios,android");
test("B50-3097181", async ({ page }) => {
	await runZTL();
	const menu = page.locator("zk=.z-menu:eq(0)").locator("zkn=a"); // the menubar's menu, its link
	const colorPicker = page.locator("zk=.z-menu:eq(1)").locator("zkn=a"); // the "Color Picker" menu, its link
	const colorpalette = page.locator("zk=.z-colorpalette");

	await menu.hover();
	await colorPicker.hover();
	await expect(colorpalette).toBeVisible();
	await page.locator("zk=.z-colorpalette-color:eq(8)").hover();
	await expect(colorpalette).toBeVisible();
	await page.locator("zk=.z-colorpalette-color:eq(18)").hover();
	await expect(colorpalette).toBeVisible();
	await page.locator("zk=.z-colorpalette-color:eq(28)").hover();
	await expect(colorpalette).toBeVisible();
});
