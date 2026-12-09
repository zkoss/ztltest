import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_426Test.scala.
test("B50-ZK-426", async ({ page }) => {
	await runZTL();
	const intbox = page.locator("zk=.z-intbox").nth(1); // "Intbox 2"
	await intbox.press("Tab");
	await intbox.fill("123");
	await blurField(intbox);

	await expect(intbox).toHaveValue("123");
});
