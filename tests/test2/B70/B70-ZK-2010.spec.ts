import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2010Test.scala.
test("B70-ZK-2010", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2010.zul

			Purpose:

			Description:

			History:
				Mon, Nov 11, 2013  4:36:57 PM, Created by jumperchen

		Copyright (C) 2013 Potix Corporation. All Rights Reserved.

		-->
		<vbox>
			<label multiline="true">
	1. select tab2 (B) or 3 (C) in 2nd tabbox, and click the button in the 2nd tabbox, you will see the tabbox kept its selection. (not back to the first tab)
</label>
			<tabbox>
				<tabs>
					<tab label="Tab1"></tab>
					<tab label="Tab2"></tab>
				</tabs>
				<tabpanels>
					<tabpanel>Panel 1
						<button label="click me 1" onClick="//do nothing"></button>
					</tabpanel>
					<tabpanel>Panel 2
						<button label="click me 2" onClick="//do nothing"></button>
					</tabpanel>
				</tabpanels>
			</tabbox>
			<zscript><![CDATA[
				ListModelList model = new ListModelList();
				model.add("A");
				model.add("B");
				model.add("C");
				model.addToSelection("A");
			]]></zscript>
			<tabbox model="\${model}">
				<template name="model:tab">
					<tab label="\${each}"></tab>
				</template>
				<template name="model:tabpanel">
					<tabpanel>Panel \${each}
						<button label="click me \${each}" onClick="//do nothing"></button>
					</tabpanel>
				</template>
			</tabbox>

		</vbox>`,
	);
	const tb = page.locator("zk=.z-tabbox:eq(1)"); // the second tabbox
	await tb.locator("zk=.z-tab").nth(1).click(); // B
	await tb.locator("zk=.z-tab").nth(2).click(); // C
	await page.locator("zk=.z-button:contains(me C)").click();
	await waitResponse(); // the check below must see the reply
	await expect(
		tb.locator("zk=.z-tab").nth(2),
		"you will see the tabbox kept its selection. (not back to the first tab)",
	).toContainClass("z-tab-selected");
});
