import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1758Test.scala.
test("B65-ZK-1758", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B65-ZK-1758.zul

			Purpose:

			Description:

			History:
				Tue, Sep 17, 2013 12:20:55 PM, Created by jumperchen

		Copyright (C) 2013 Potix Corporation. All Rights Reserved.

		-->
		<window id="win" width="600px" border="normal">
			You should see '#lb listitem 2' and '#lb > listitem 2' below, not '#lb > listitem 5'
			<listbox id="lb">
				<listhead>
					<listheader label="row0" />
				</listhead>
				<listitem>
					<listcell label="item0" />
				</listitem>
				<listitem>
					<listcell label="item1" />
				</listitem>
			</listbox>
			<separator />
			<listbox id="nohead">
				<listitem>
					<listcell label="i0" />
				</listitem>
				<listitem>
					<listcell label="i1" />
				</listitem>
				<listitem>
					<listcell label="i2" />
				</listitem>
			</listbox>
			<separator />
			<hbox>#lb listitem <label id="msg" /></hbox>
			<hbox>#lb > listitem <label id="msg2" /></hbox>
			<zscript><![CDATA[
				List comps = org.zkoss.zk.ui.select.Selectors.find(page, "#lb listitem");
				msg.setValue("" + comps.size());
				comps = org.zkoss.zk.ui.select.Selectors.find(page, "#lb > listitem");
				msg2.setValue("" + comps.size());
			]]></zscript>

		</window>`,
	);
	await expect(
		page.locator("zk=.z-hbox .z-label:contains(2)"),
		"You should see '#lb listitem 2' and '#lb > listitem 2' below, not '#lb > listitem 5'",
	).toHaveCount(2);
});
