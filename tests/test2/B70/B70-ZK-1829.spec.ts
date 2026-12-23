import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_1829Test.scala.
test("B70-ZK-1829", async ({ page }) => {
	await runZTL(
		`<window apply="org.zkoss.zktest.test2.B70_ZK_1829" width="300px" border="normal">
			Should not show any error message.
		</window>`,
	);
	await expect(page.locator("zk=.z-error"), "should see no javascript error").toHaveCount(0);
});
