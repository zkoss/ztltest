import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_774Test.scala.
test("B60-ZK-774", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				There should be no gap between the bottom red border the bottom green border.
			</div>
			<window title="Panel toolbar" border="normal" width="400px" height="400px">
				<panel hflex="1" vflex="1" style="border: 1px solid #009900">
					<panelchildren>
						Panelchildren Content
					</panelchildren>
					<toolbar mold="panel" align="end" style="border: 1px solid #990000">
						<button label="OK"/>
					</toolbar>
				</panel>
			</window>
		</zk>`,
	);
	const bodyHeight = await measure(page.locator("zk=.z-panel-body"), "height");
	const panelchildrenHeight = await measure(page.locator("zk=.z-panelchildren"), "outerHeight");
	const panelHeight = await measure(page.locator("zk=.z-panel-bottom"), "height"); // the panel's toolbar area
	await expectEqualWithin(bodyHeight, panelchildrenHeight + panelHeight, 1);
});
