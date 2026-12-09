import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3792Test.scala.
test("B85-ZK-3792", async ({ page }) => {
	await runZTL();
	const datebox = page.locator("zk=@datebox").locator("zkn=real"); // its input
	await datebox.pressSequentially("3:00 am");
	await page.locator("body").click();
	await expect(datebox).toHaveValue("03:00 AM");
});
