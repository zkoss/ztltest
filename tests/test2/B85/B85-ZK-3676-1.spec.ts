import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3676_1Test.scala.
test("B85-ZK-3676-1", async ({ page }) => {
	await runZTL(`<include src="/test2/B85-ZK-3676.zul"/>`);
	await waitResponse(); // the fade-in leaves no mark when it ends, and ZK ignores a click elsewhere until then
	await page.locator("zk=$red").click();
	await expect(page.locator("zk=.z-notification"), "Notification should be closed.").toBeHidden();
});
