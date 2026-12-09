import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2160Test.scala.
ignoreBrowsers("ios,android");
test("B70-ZK-2160", async ({ page }) => {
	await runZTL();
	await windowResizeTo(1024, 300);

	const menu = page.locator("zk=@menu:visible").first(); // "Click me"
	await menu.click();

	const popup = page.locator("zk=@menupopup:visible");
	await expect
		.poll(
			async () => {
				const popupBox = (await popup.boundingBox())!;
				const menuBox = (await menu.boundingBox())!;
				return popupBox.x + popupBox.width <= menuBox.x + 1 || popupBox.x >= menuBox.x + menuBox.width - 1;
			},
			{ message: "the menupopup should open beside the menu" },
		)
		.toBe(true);
	await expect
		.poll(
			async () => {
				const box = (await popup.boundingBox())!;
				return box.x >= 0 && box.x + box.width <= (await prop(page.locator("html"), "clientWidth"));
			},
			{ message: "the menupopup should open inside the window" },
		)
		.toBe(true);
	const openedLeft = (await popup.boundingBox())!.x;
	await page.waitForTimeout(2500); // the page's 2 s timer must not move the popup

	await expect
		.poll(async () => (await popup.boundingBox())!.x, { message: "the menupopup should stay where it opened" })
		.toBe(openedLeft);
});
