import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2107058Test.scala.
test("B35-2107058", async ({ page }) => {
	await runZTL();
	const password = page.locator("zk=$password");
	const message = page.locator("zk=.z-window-highlighted .z-label"); // the alert's message
	const okButton = page.locator("zk=.z-messagebox-button"); // the alert's button
	await page.locator("zk=$username").pressSequentially("hello");
	await password.pressSequentially("world");
	await expect(page.locator("zk=$realname")).toHaveText("your real name"); // this text can move the button mid-click
	await page.locator("zk=$btn").click();
	await expect(message).toHaveText("Login button clicked");
	await okButton.click();
	await expect(okButton).toBeHidden(); // the alert has closed
	await password.focus();
	await password.press("Enter");
	await expect(message).toHaveText("Window.onOK triggered, password=world");
});
