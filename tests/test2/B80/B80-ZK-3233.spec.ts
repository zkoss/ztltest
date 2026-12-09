import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3233Test.scala.
test("B80-ZK-3233", async ({ page }) => {
	await runZTL();
	const inp1 = page.locator("zk=.z-datebox-input:eq(0)");
	const inp2 = page.locator("zk=.z-textbox:eq(0)");
	const errorboxes = page.locator("zk=.z-errorbox:visible");
	await inp1.focus();
	await inp1.pressSequentially("a");
	await inp1.press("Tab");
	await inp2.focus();
	await inp2.pressSequentially("a");
	await inp2.press("Tab");
	await expect(errorboxes).toHaveCount(2);
	await page.locator("zk=.z-tab:eq(1)").click();
	await expect(errorboxes).toHaveCount(0);
	await page.locator("zk=.z-tab:eq(0)").click();
	await expect(errorboxes).toHaveCount(2);
});
