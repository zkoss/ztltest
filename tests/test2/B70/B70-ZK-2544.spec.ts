import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2544Test.scala.
test("B70-ZK-2544", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2544.zul

			Purpose:

			Description:

			History:
				Thu, Feb 26, 2015 10:13:08 AM, Created by jumperchen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk xmlns:w="client">
			Please click the combobox's button, the listitem should be selected, and you should not see any "clicked" in zk client log
			<zscript><![CDATA[
				ListModelList model = new ListModelList();
				model.add("1");
				model.add("2");
				model.add("3");
			]]></zscript>
			<listbox model="\${model}" nonselectableTags="" onSelect="System.out.println(self.selectedItem)" width="100%">
				<listhead>
					<listheader label="Combobox" width="100px" />
					<listheader label="Textbox"  />
				</listhead>
				<template name="model" var="record">
					<listitem value="\${record}" onClick='Clients.log("Clicked")'>
						<listcell>
							<combobox model="\${model}" width="100%">
								<template name="model" var="option">
									<comboitem label="\${option}" />
								</template>
							</combobox>
						</listcell>
						<listcell>
							<textbox />
							<button label="test" />
						</listcell>
					</listitem>
				</template>
			</listbox>
		</zk>`,
	);
	await page.locator("zk=.z-combobox-button").nth(0).click(); // the first row's Combobox button
	await expect(getZKLog()).toContain("Clicked");
	await expect(page.locator("zk=.z-listitem").nth(0)).toContainClass("z-listitem-selected");
});
