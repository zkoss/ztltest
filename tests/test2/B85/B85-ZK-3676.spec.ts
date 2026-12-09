import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3676Test.scala.
test("B85-ZK-3676", async ({ page }) => {
	await runZTL();
	const notification = page.locator("zk=.z-notification"); // the INFO notification
	await waitResponse(); // the fade-in leaves no mark when it ends, and ZK ignores a click elsewhere until then
	await page.locator("zk=$green").click();
	await expect(notification, "Notification should be closed.").toBeHidden();
});
