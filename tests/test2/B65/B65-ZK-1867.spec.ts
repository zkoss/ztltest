import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1867Test.scala.
test("B65-ZK-1867", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B65-ZK-1867.zul

			Purpose:

			Description:

			History:
				Fri, Jul 26, 2013  4:08:40 PM, Created by jumperchen

		Copyright (C) 2013 Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<label multiline="true">
	1.select on listbox, you will see the grid shows only one row as same as your selection
	2.click add to add more new items.
	3.select on the new item of the listbox, the new added item should be shown on grid
	</label>
			<window border="normal" hflex="1" vflex="1">
				<zscript><![CDATA[

					ListModelList model1 = new ListModelList();
					model1.add("A");
					model1.add("B");
					model1.add("C");
					ListModelList model2 = new ListModelList();
					model2.add("A");
					model2.add("B");
					model2.add("C");

					void doSelect(int index){
						List children = grid1.getRows().getChildren();
						for(int i=0;i<children.size();i++){
							children.get(i).setVisible(i==index?true:false);
						}
					}
					void doAdd(){
						String str = ""+new Date();
						model1.add(str);
						model2.add(str);
					}
				]]></zscript>
				<button label="add" onClick="doAdd()"/>
				<listbox id="listbox1" model="\${model1}" onSelect="doSelect(listbox1.getSelectedIndex())"></listbox>
				<grid id="grid1" model="\${model2}">
					<template name="model">
						<row visible="false">
							<label value="\${each}"></label>
						</row>
					</template>
				</grid>

			</window>
		</zk>`,
	);
	await page.locator("zk=.z-listitem:contains(A)").click();
	const row = page.locator("zk=.z-row:visible");
	await expect(row, "the grid shows only one row as same as your selection").toHaveCount(1);
	await expect(row).toContainText("A");

	await page.locator("zk=.z-button:contains(add)").click();
	await expect(page.locator("zk=@listitem")).toHaveCount(4); // the click's change has arrived
	const last = page.locator("zk=.z-listitem:last-child");
	await last.click();
	await expectEqual(
		prop(last, "textContent"),
		prop(row, "textContent"),
		"the new added item should be shown on grid",
	);
});
