import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_842Test.scala.
test("B50-ZK-842", async ({ page }) => {
	await runZTL();
	const intbox = page.locator("zk=.z-intbox");
	await intbox.fill("-1");
	await blurField(intbox);
	await expect(page.locator("zk=.z-errorbox"), "should see an error message.").toHaveCount(1);
});
