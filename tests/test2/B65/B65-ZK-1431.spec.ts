import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1431Test.scala.
test("B65-ZK-1431", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
                      Should not see "processing..." message.
                    </label>
			<include height="200px" src="/test2/B65-ZK-1431-1.zul" mode="defer"/>
		</zk>`,
	);
	await expect(page.locator("zk=.z-loading")).toHaveCount(0);
});
