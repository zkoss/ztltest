import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2812Test.scala.
test("B70-ZK-2812", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2812.zul

			Purpose:

			Description:

			History:
				Mon, Jul 13, 2015  12:10:34 PM, Created by jameschu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<window apply="org.zkoss.bind.BindComposer" viewModel="@id('vm') @init('org.zkoss.zktest.test2.B70_ZK_2812_VM')">
				<label multiline="true">
			1. open/close each group in grid
			2. you should see notifications
		</label>
				<grid model="@load(vm.groupmodel)">
					<columns>
						<column label="Cols" />
					</columns>
					<template name="model:group">
						<group label="\${each}" onOpen="@command('open')"/>
					</template>
					<template name="model">
						<row>
							<label value="\${each}" />
						</row>
					</template>
				</grid>
			</window>
		</zk>`,
	);
	const notification = page.locator("zk=.z-notification");
	const groupIcons = page.locator("zk=.z-group-icon");
	// make sure no notification is present at init
	await expect(notification).toHaveCount(0);
	// click to open group 1
	await groupIcons.nth(0).click();
	await waitResponse(); // the fade-in leaves no mark when it ends, and ZK ignores a click elsewhere until then
	// check notification appears
	await expect(notification.first()).toBeAttached();
	// click to close group 1
	await groupIcons.nth(0).click();
	await waitResponse(); // the check below must not see the old notification, which fades out
	// check notification appears
	await expect(notification.first()).toBeAttached();
	// click to open group 2
	await groupIcons.nth(1).click();
	await waitResponse(); // the check below must not see the old notification, which fades out
	// check notification appears
	await expect(notification.first()).toBeAttached();
	// click to close group 2
	await groupIcons.nth(1).click();
	await waitResponse(); // the check below must not see the old notification, which fades out
	// check notification appears
	await expect(notification.first()).toBeAttached();
});
