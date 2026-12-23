import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2558Test.scala.
test("B70-ZK-2558", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2558.zul

			Purpose:

			Description:

			History:
				Wed, Jan 28, 2015 11:00:25 AM, Created by Chunfu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<label multiline="true">
				1. click grid tab
				2. you should not see js error
			</label>
			<tabbox id="tb">
				<tabs>
					<tab label="start"/>
					<tab label="grid">
						<attribute name="onClick"><![CDATA[
							Columns cols = new Columns();
							gr.appendChild(cols);
							cols.appendChild(new Column("AAA"));
							cols.appendChild(new Column("BBB"));
							cols.appendChild(new Column("CCC"));
							fr.setColumns(1);
						]]></attribute>
					</tab>
					<tab label="other"/>
				</tabs>
				<tabpanels>
					<tabpanel>start content</tabpanel>
					<tabpanel>
						<grid id="gr">
							<frozen id="fr" columns="0"/>
							<rows>
								<row><label value="aaa value"/><label value="bbb value"/><label value="ccc value"/></row>
								<row><label value="aaa value"/><label value="bbb value"/><label value="ccc value"/></row>
								<row><label value="aaa value"/><label value="bbb value"/><label value="ccc value"/></row>
							</rows>
						</grid>
					</tabpanel>
					<tabpanel>other content</tabpanel>
				</tabpanels>
			</tabbox>
		</zk>`,
	);
	await page.locator("zk=.z-tab").nth(1).click(); // the "grid" tab
	await expect(page.locator("zk=@column")).toHaveCount(3); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toBeHidden();
});
