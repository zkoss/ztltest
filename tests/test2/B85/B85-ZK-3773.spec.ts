import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3773Test.scala.
test("B85-ZK-3773", async ({ page }) => {
	await runZTL();
	const themes = page.locator("zk=@groupbox @button");
	const testInTheme = async (themeBtn: Locator) => {
		const theme = (await themeBtn.textContent())!;
		await themeBtn.click();
		// the page has been built again in the theme
		await expect(page.locator("zk=@groupbox @label")).toContainText(theme, { ignoreCase: true });
		const msgbox = page.locator("zk=@button:eq(0)"); // "Messagebox"
		await msgbox.click();
		const msgboxbtns = page.locator("zk=.z-messagebox-button");
		await expect
			.poll(
				async () => {
					const leftBtnOffsetRight =
						(await measure(msgboxbtns.nth(0), "offsetLeft")) +
						(await measure(msgboxbtns.nth(0), "outerWidth"));
					const rightBtnOffsetLeft = await measure(msgboxbtns.nth(1), "offsetLeft");
					return rightBtnOffsetLeft - leftBtnOffsetRight >= 3;
				},
				{ message: "The buttons must have some spaces" },
			)
			.toBe(true);
		await expect(page.locator("zk=.z-messagebox-buttons"), "The buttons should be centered").toHaveCSS(
			"text-align",
			"center",
		);
		await msgboxbtns.nth(0).click(); // "No"
	};
	for (let i = 0; i <= 2; i++) {
		await testInTheme(themes.nth(i));
	}
	// the redirect reloads the page: end the test after that, not during it
	const reloaded = page.waitForEvent("load");
	await page.locator("zk=$restore").click();
	await reloaded;
});
