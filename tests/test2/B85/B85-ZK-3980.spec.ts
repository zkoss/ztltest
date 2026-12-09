import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3980Test.scala.
test("B85-ZK-3980", async ({ page }) => {
	await runZTL();
	const notification = page.locator("zk=@notification");
	await page.locator("zk=@button").click();
	await waitResponse(); // the fade-in leaves no mark when it ends, and ZK ignores a click elsewhere until then
	await expect(notification, "Notification should appear").toBeVisible();
	await expect(getZKLog(), "Should be no javascript error").toBe("");

	await page.locator("zk=@label").click();
	await expect(notification, "Notification should disappear").toBeHidden();
});
