import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2160Test.scala.
ignoreBrowsers("ios,android");
test("B70-ZK-2160", async ({ page }) => {
	await runZTL();
	await windowResizeTo(1024, 300);

	const menu = page.locator("zk=@menu:visible").first(); // "Click me"
	await menu.click();

	const popup = page.locator("zk=@menupopup:visible").first(); // the one "Click me" opens
	await expect
		.poll(
			async () => {
				const popupLeft = await measure(popup, "offsetLeft");
				const popupRight = popupLeft + (await measure(popup, "outerWidth"));
				const menuLeft = await measure(menu, "offsetLeft");
				const menuRight = menuLeft + (await measure(menu, "outerWidth"));
				return popupRight <= menuLeft + 1 || popupLeft >= menuRight - 1;
			},
			{ message: "the menupopup should open beside the menu" },
		)
		.toBe(true);
	const openedLeft = await measure(popup, "offsetLeft");
	await page.waitForTimeout(2500); // the page's 2 s timer must not move the popup

	await expect(measure(popup, "offsetLeft"), "the menupopup should stay where it opened").toBe(openedLeft);
});
