import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_361Test.scala.
test("B50-ZK-361", async ({ page }) => {
	// Run syntax 2
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>
		<?component name="include" extends="include" mode="defer" ?>
		<!--
		B50-ZK-361.zul

			Purpose:

			Description:

			History:
				Fri Aug 26 14:26:01 TST 2011, Created by jumperchen

		Copyright (C) 2011 Potix Corporation. All Rights Reserved.

		-->
		<window title="Grid with Group feature" border="normal">
			<html><![CDATA[
				Please click the fill button, then you should not see any Javascript error.
			]]></html>

			<button id="btn" label="fill"/>
			<portallayout>
				<portalchildren width="50%" fulfill="btn.onClick">
					<panel height="200px" title="Popup">
						<panelchildren>
							<include src="/test2/Z35-portallayout-comp.zul?popup1=true" />
						</panelchildren>
					</panel>
					<panel height="500px" title="Chart">
						<panelchildren>
							<include src="/test2/Z35-portallayout-comp.zul?chart1=true" />
						</panelchildren>
					</panel>
				</portalchildren>
				<portalchildren width="50%" fulfill="btn.onClick">
					<panel height="120px" title="Fisheye">
						<panelchildren>
							<include src="/test2/Z35-portallayout-comp.zul?fisheye1=true" />
						</panelchildren>
					</panel>
				</portalchildren>

			</portallayout>

		</window>`,
	);
	await page.locator("zk=$btn").click();
	await expect(page.locator("zk=@panel")).toHaveCount(3); // the click's change has arrived

	await expect(page.locator("zk=.z-error"), "should not see any Javascript error").toHaveCount(0);
});
