import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2356Test.scala.
test("B70-ZK-2356", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2356.zul

			Purpose:

			Description:

			History:
				Wed, Jul 16, 2014  3:09:33 PM, Created by jerrychen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<div>
				if you see the menupopup don't have the same height to the top when clicking on the three menus, that's a bug.
			</div>
			<menubar>
				<menu label="menu1" >
					<menupopup onOpen="org.zkoss.lang.Threads.sleep(500);">
						<menuitem label="menu11"></menuitem>
						<menuitem label="menu12"></menuitem>
						<menuitem label="menu13"></menuitem>
						<menuitem label="menu14"></menuitem>
					</menupopup>
				</menu>
				<menu label="menu2">
					<menupopup onOpen="">
						<menuitem label="menu21"></menuitem>
						<menuitem label="menu22"></menuitem>
						<menuitem label="menu23"></menuitem>
						<menuitem label="menu24"></menuitem>
					</menupopup>
				</menu>
				<menu label="menu3">
					<menupopup>
						<menuitem label="menu31"></menuitem>
						<menuitem label="menu32"></menuitem>
						<menuitem label="menu33"></menuitem>
						<menuitem label="menu34"></menuitem>
					</menupopup>
				</menu>
			</menubar>
		</zk>`,
	);
	const menus = page.locator("zk=@menu");
	const menupopups = page.locator("zk=@menupopup");
	// each menu at its centre: in Firefox a point near the corner falls outside the menu's rounded border
	await menus.first().click();
	const sTop = await measure(menupopups.first(), "scrollTop");
	await menus.first().click();
	await menus.nth(1).click();
	await expect(measure(menupopups.nth(1), "scrollTop"), "menupopups should have same height of top.").toBe(sTop);
	await menus.nth(1).click();
	await menus.nth(2).click();
	await expect(measure(menupopups.nth(2), "scrollTop"), "menupopups should have same height of top.").toBe(sTop);
});
