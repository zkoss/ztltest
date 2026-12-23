import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2152Test.scala.
test("B70-ZK-2152", async ({ page }) => {
	await runZTL();
	const buttons = page.locator("zk=.z-datebox-button"); // each Datebox's button, top to bottom
	const timeboxes = page.locator("zk=.z-timebox-input"); // the Timebox in each Datebox's popup
	const dateboxes = page.locator("zk=@datebox");

	await buttons.nth(0).click();
	let inp = timeboxes.nth(0);
	await inp.click();
	await inp.selectText();
	await inp.press("Home");
	await inp.pressSequentially("210000");
	await inp.press("Enter");
	await expect(dateboxes.nth(0).locator("zkn=real")).toHaveValue("10/10/2014 21:00:00");

	await buttons.nth(1).click();
	inp = timeboxes.nth(1);
	await inp.click();
	await inp.selectText();
	await inp.press("Home");
	await inp.pressSequentially("110000");
	await inp.press("Enter");
	await expect(dateboxes.nth(1).locator("zkn=real")).toHaveValue("10/10/2014 11:00:00 AM");

	await buttons.nth(2).click();
	inp = timeboxes.nth(2);
	await inp.click();
	await inp.selectText();
	await inp.press("Home");
	await inp.pressSequentially("110000");
	await inp.press("ArrowRight");
	await inp.press("Enter");
	await expect(dateboxes.nth(2).locator("zkn=real")).toHaveValue("10/10/2014 11:00:00 AM");

	await buttons.nth(3).click();
	inp = timeboxes.nth(3);
	await inp.click();
	await inp.selectText();
	await inp.press("Home");
	await inp.pressSequentially("210000");
	await inp.press("Enter");
	await expect(dateboxes.nth(3).locator("zkn=real")).toHaveValue("10/10/2014 21:00:00");
});
