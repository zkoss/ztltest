import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1516Test.scala.
test("B65-ZK-1516", async ({ page }) => {
	await runZTL(
		`<zk>
			Should not see "processing..." bar.
			<hlayout>
				<textbox hflex="1" value="1"/>
				<textbox hflex="2" value="2"/>
				<timer/>
				<script/>
			</hlayout>
		</zk>`,
	);
	await expect(page.locator("zk=.z-loading")).toHaveCount(0);
});
