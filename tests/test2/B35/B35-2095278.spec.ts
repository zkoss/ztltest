import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2095278Test.scala.
test("B35-2095278", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B35-2095278.zul

		{{IS_NOTE
			Purpose:

			Description:

			History:
				Mon Sep  8 10:18:18     2008, Created by tomyeh
		}}IS_NOTE

		Copyright (C) 2008 Potix Corporation. All Rights Reserved.

		{{IS_RIGHT
		}}IS_RIGHT
		-->
		<window width="100%" height="100%">
			<vbox>
				You shall see the "hello" button shown up when you click the "toggle visibility"
				button.
				<button id="tv" label="toggle visibility" onClick="bt.visible=!bt.visible"/>
				<button id="bt" label="hello" visible="false"/>
			</vbox>
		</window>`,
	);
	const b1 = page.locator("zk=$bt");
	await expect(b1).toBeHidden();

	// click open button
	await page.locator("zk=$tv").click();

	// b1 shown up
	await expect(b1).toBeVisible();
});
