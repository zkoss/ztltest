import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2990Test.scala.
test("B70-ZK-2990", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-button:contains(Show notification!)").click();
	await waitResponse(); // the fade-in leaves no mark when it ends, and the window must close after it

	await page.locator("zk=.z-window-close").click();
	await expect(page.locator("zk=@window")).toHaveCount(0); // the click's change has arrived

	const notification = page.locator("zk=.z-notification");
	await notification.locator("zk=.z-notification-close").click();

	await expect(notification).toBeHidden();
});
