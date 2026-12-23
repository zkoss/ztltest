import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2636Test.scala.
test("B70-ZK-2636", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2636.zul

			Purpose:

			Description:

			History:
				Wed, Feb 25, 2015  3:50:42 PM, Created by jumperchen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<div apply="org.zkoss.bind.BindComposer"
			viewModel="@id('vm') @init('org.zkoss.zktest.test2.B70_ZK_2636VM')"
			validationMessages="@id('vmsgs')"
			form="@id('fx') @load(vm.bean) @save(vm.bean, before='save') @validator(vm.beanValidator, prefix='p_')">
			Please selected an item and click two buttons "Show" and "Save", you should see "null" in the console.
			<combobox id="cbx" model="@load(vm.letters)" selectedItem="@bind(fx.letter)"
				errorMessage="@load(vmsgs['p_letter'])"
				onChange="@command('onChangeLetter')">
				<template name="model">
					<comboitem label="\${each}" />
				</template>
			</combobox>
			<button onClick='Clients.log("" + (cbx.getSelectedItem() != null?cbx.getSelectedItem().getLabel() : "null"))' label="Show"/>
			<button onClick="@command('save')">Save</button>
		</div>`,
	);
	const show = page.locator("zk=@button").nth(0);
	const save = page.locator("zk=@button").nth(1);
	await page.locator("zk=.z-combobox-button").click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await page.locator("zk=.z-combobox-popup ul li").first().click(); // "a"
	await show.click();
	await save.click();
	await expect(getZKLog()).toBe("a\nValidate value: a");
});
