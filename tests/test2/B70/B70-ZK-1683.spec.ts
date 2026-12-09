import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_1683Test.scala.
test("B70-ZK-1683", async ({ page }) => {
	await runZTL();
	const modal = page.locator("zk=.z-window-modal");
	await expect(modal, "You should not see an endless loop for the alert message.").toHaveCount(1);
	await page.locator("zk=.z-window-close").click(); // the error alert's close button
	await expect(modal, "You should not see an endless loop for the alert message.").toHaveCount(1);
});
