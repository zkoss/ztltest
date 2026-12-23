import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1909Test.scala.
test("B65-ZK-1909", async ({ page }) => {
	await runZTL(
		`<zk>
			enter number 111 to the doublebox and blur, it should not show any error message.
			<separator></separator>
			<doublebox maxlength="3" onChange=""/>
		</zk>`,
	);
	const box = page.locator("zk=.z-doublebox");
	await box.pressSequentially("111");
	await blurField(box);

	await expect(page.locator("zk=.z-errbox"), "should not show any error message").toHaveCount(0);
});
