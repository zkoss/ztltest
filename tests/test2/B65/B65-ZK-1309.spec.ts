import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1309Test.scala.
test("B65-ZK-1309", async ({ page }) => {
	await runZTL();
	const notification = page.locator("zk=.z-notification");
	await page.locator("zk=@button:contains(Open)").click();
	await expect(page.locator("zk=.z-window-modal"), "should show modal window").toBeVisible();
	await page.locator("zk=.z-button:contains(click)").click();
	await waitResponse(); // the fade-in leaves no mark when it ends, and ZK ignores a press elsewhere until then
	await expect(notification, "should show notification").toBeVisible();
	// the modal window's title bar
	await dragdropTo(page.locator("zk=.z-window-header-move"), { x: 2, y: 2 }, { x: 52, y: 2 });
	await expect(notification).toBeHidden(); // the notification has closed
	await expect(page.locator("zk=.z-modal-mask"), "the mask of modal window can't disappear").toBeVisible();
	await expect(notification, "should hide notification").toBeHidden();
});
