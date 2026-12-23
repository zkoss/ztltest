import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3635Test.scala.
test("B85-ZK-3635", async ({ page, browserName }) => {
	await runZTL();
	const textboxes = page.locator("zk=.z-textbox"); // the two Textboxes in the popup
	await page.locator("zk=.z-bandbox-button").click();
	await waitResponse(); // the popup's slide-down leaves no mark when it ends
	await textboxes.nth(0).click();

	// Safari (WebKit) tabs between text fields only; Alt+Tab moves to every control.
	const tab = browserName === "webkit" ? "Alt+Tab" : "Tab";
	await page.keyboard.press(tab);
	await page.keyboard.press(tab);

	await expect(page.locator("zk=.z-bandpopup")).toBeAttached();
	await expect(textboxes.nth(1)).toBeFocused();
});
