import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1575Test.scala.
test("B65-ZK-1575", async ({ page }) => {
	await runZTL(
		`<zk>
			<groupbox title="groupbox" mold="3d" vflex="min" open="false">
				<div height="100px">test</div>
			</groupbox>
		</zk>`,
	);
	await expect(page.locator("zk=.z-error"), "should see no javascript error").toHaveCount(0);
});
