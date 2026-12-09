import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1557Test.scala.
test("B65-ZK-1557", async ({ page }) => {
	await runZTL(
		`<zk>
			Please click the "Caption" once, and then it should show the content of the groupbox
			<groupbox mold="3d" width="100%" open="false">
				<caption label="Caption" />
				<div>
					<label value="Label 1"/>
					<textbox cols="30" maxlength="50" focus="true"/>
				</div>
				<div visible="false">
					<label value="Label 2"/>
					<combobox readonly="true"/>
				</div>
			</groupbox>
		</zk>`,
	);
	await page.locator("zk=.z-caption").click();

	await expect(page.locator("zk=.z-groupbox-content"), "should show the content of the groupbox").not.toHaveCSS(
		"display",
		"none",
	);
});
