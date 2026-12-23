import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2722Test.scala.
test("B70-ZK-2722", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2722.zul

			Purpose:

			Description:

			History:
				Fri, May 29, 2015  11:30:29 PM, Created by Jameschu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<zscript><![CDATA[
				ListModelList model = new ListModelList();

				model.add("a");
				//model.add("b");

				public void clear(){
					grid.getModel().clear();
				}
			]]>
			</zscript>
			<label multiline="true">
					1. click 'clear' and you should see "a" disappeared with no Exceptions
				</label>
			<custom-attributes org.zkoss.zul.grid.rod = "true"/>
			<grid id="grid" model="\${model}" mold="paging" autopaging="true" pageSize="3">
				<template name="model">
					<row>
						<label value="\${each}" />
					</row>
				</template>
			</grid>
			<button onClick="clear()">clear</button>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=@label")).toHaveCount(1);
	await expect(page.locator("zk=@label")).not.toHaveText("a");
	await expect(page.locator("zk=.z-messagebox-error")).toHaveCount(0);
});
