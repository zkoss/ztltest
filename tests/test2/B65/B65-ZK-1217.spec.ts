import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1217Test.scala.
test("B65-ZK-1217", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true"><![CDATA[
1. Please click upon "Contacts" to close the groupbox, and then open/close panel or borderlayout's north.
2. Please click upon "Contacts" to open the groupbox, and then its content shouldn't be hidden.
]]></label>
			<panel title="panel" border="normal" width="100px"
				collapsible="true">
				<panelchildren>
					<groupbox mold="3d" height="100%">
						<caption label="Contacts" />
						<div>a</div>
						<div>a</div>
					</groupbox>
				</panelchildren>
			</panel>

			<borderlayout  width="100px">
				<west title="north" collapsible="true">
					<div>
						<groupbox mold="3d" height="100%">
							<caption label="Contacts" />
							<div>a</div>
							<div>a</div>
						</groupbox>
					</div>
				</west>
			</borderlayout>
		</zk>`,
	);

	async function captionTest(n: number) {
		const nthCaption = page.locator(`zk=@caption:eq(${n})`);
		const collapsibleWidget = page.locator(`zk=.z-groupbox:eq(${n})`).locator("zkn=cave"); // its content
		const block = await css(collapsibleWidget, "display");
		await nthCaption.click();
		await expect(collapsibleWidget, "panel or borderlayout should be open/close").not.toHaveCSS("display", block);
		await nthCaption.click();
		await expect(collapsibleWidget, "its content shouldn't be hidden").toHaveCSS("display", block);
	}

	for (let n = 0; n <= 1; n++) {
		await captionTest(n);
	}
});
