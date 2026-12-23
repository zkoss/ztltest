import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1205Test.scala.
test("B60-ZK-1205", async ({ page }) => {
	await runZTL();
	const notification = page.locator("zk=.z-notification");
	await page.locator("zk=.z-button:contains(click me)").click();
	await expect(notification, "should exist").toBeVisible();
	await expect(notification, "displays a notification message").not.toHaveCSS("visibility", "hidden");

	await page.waitForTimeout(2000); // the notification must still show after 2 s
	await expect(
		notification,
		"The message should not disappear immediately after it opened. Otherwise, it is an error.",
	).toHaveCount(1);

	await page.locator("zk=.z-panel").click();
	await expect(notification, "The message should only close upon mouse click.").toBeHidden();
});
