import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1227Test.scala.
test("B60-ZK-1227", async ({ page }) => {
	await runZTL(
		`<zk>
			Should not see any error message.<separator/>
			<decimalbox value="1111.112" locale="pt" format="#.##0,0##"/>
		</zk>`,
	);
	await expect(page.locator("zk=.z-errorbox"), "should not see any error message.").toHaveCount(0);
});
