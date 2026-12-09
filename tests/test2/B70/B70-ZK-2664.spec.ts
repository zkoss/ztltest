import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2664Test.scala.
test("B70-ZK-2664", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2664.zul

			Purpose:

			Description:

			History:
				Tue Jul 7 14:30:29 CST 2015, Created by jameschu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<window border="normal" title="hello" apply="org.zkoss.bind.BindComposer" viewModel="@id('vm') @init('org.zkoss.zktest.test2.B70_ZK_2664')">
				<label multiline="true">
			1. click the "Remove" Button next to "item 2"
			2. you should not see "item 1" focus
		</label>
				<grid model="@bind(vm.model)">
					<columns>
						<column label="Header" />
					</columns>
					<template name="model">
						<row>
							<hbox >
								<textbox inplace="true" value="@bind(each)" />
								<button onClick="@command('remove',item = each)" label="Remove" />
							</hbox>
						</row>
					</template>
				</grid>
			</window>
		</zk>`,
	);
	await page.locator("zk=button").nth(1).click(); // click second button
	await expect(page.locator("zk=@row")).toHaveCount(4); // the click's change has arrived
	// check the first input widget should NOT have focus
	await expect(page.locator("zk=input").nth(0)).not.toBeFocused();
});
