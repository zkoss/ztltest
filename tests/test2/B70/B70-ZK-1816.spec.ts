import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_1816Test.scala.
test("B70-ZK-1816", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-1816.zul

			Purpose:

			Description:

			History:
				Mon Jun  1 11:50:25 CST 2015, Created by chunfu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<label multiline="true">
					1. hide 1st listheader
					2. sort 2nd listheader
					3. 1st listheader shouldn't appear
				</label>
			<listbox id="box">
				<listhead menupopup="auto">
					<listheader label="Name" sort="auto" />
					<listheader label="Gender" sort="auto" />
					<listheader label="Age"  sort="auto"/>
					<listheader label="Description"  sort="auto"/>
				</listhead>
				<listitem>
					<listcell label="Mary" />
					<listcell label="FEMALE" />
					<listcell label="18" />
					<listcell label="A young lady." />
				</listitem>
				<listitem>
					<listcell label="Emma" />
					<listcell label="FEMALE" />
					<listcell label="19" />
					<listcell label="A young lady." />
				</listitem>
				<listitem>
					<listcell label="John" />
					<listcell label="MALE" />
					<listcell label="20" />
					<listcell label="A college student." />
				</listitem>
				<listitem>
					<listcell label="Jane" />
					<listcell label="FEMALE" />
					<listcell label="32" />
					<listcell label="A remarkable artist." />
				</listitem>
				<listitem>
					<listcell label="Judy" />
					<listcell label="FEMALE" />
					<listcell label="34" />
					<listcell label="A remarkable artist." />
				</listitem>
				<listitem>
					<listcell label="Henry" />
					<listcell label="MALE" />
					<listcell label="29" />
					<listcell label="A graduate." />
				</listitem>
				<listitem>
					<listcell label="Howard" />
					<listcell label="MALE" />
					<listcell label="21" />
					<listcell label="A graduate." />
				</listitem>
			</listbox>
		</zk>`,
	);
	const listheader = page.locator("zk=.z-listheader");
	const listheadBtn = page.locator("zk=.z-listheader-button");
	await listheader.nth(0).hover();
	await listheadBtn.first().click(); // the "Name" header's menu button
	await page.locator("zk=.z-menuitem-content").nth(4).click(); // the column menu's "Name" item
	await listheader.nth(1).hover();
	await listheader.nth(1).click();
	await expect(page.locator("zk=@listitem").nth(2)).toContainText("FEMALE"); // the click's change has arrived
	// the header's <col> that sizes the "Name" column
	await expect(listheader.nth(0).locator("zkn=hdfaker")).toHaveCSS("visibility", "collapse");
});
