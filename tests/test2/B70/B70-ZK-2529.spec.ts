import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2529Test.scala.
test("B70-ZK-2529", async ({ page }) => {
	await runZTL();
	const text = page.locator("zk=.z-textbox");
	for (let i = 0; i <= 2; i++) {
		const t = text.nth(i);
		await t.pressSequentially("chunfu");
		await blurField(t);
		await expect(t).toHaveValue("chunfu");
	}
});
