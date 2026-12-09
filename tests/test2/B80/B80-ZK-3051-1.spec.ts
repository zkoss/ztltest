import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3051_1Test.scala.
test("B80-ZK-3051-1", async ({ page }) => {
	// have to use zscript to solve the src path issue
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>
		<!--
		B80-ZK-3051-1.zul

			Purpose:

			Description:

			History:
				Wed, Dec 30, 2015  3:14:55 PM, Created by Sefi

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<label multiline="true">
When a combobox popup is to tall to be opened bellow the combobox, it is opened from the top of the current frame instead.
If the combobox text-input is in the middle of the page, it can be covered by the drop down popup menu, which makes typing difficult.

click the combobox, if the bottom space is not enouth to show popup, the popup will try to show on top of text-input;
if the top space is not enouth either, the popup will force show on the bottom of text-input.
</label>
			<iframe width="250px" height="200px" src="test2/B80-ZK-3051-2.zul">
			</iframe>
		</zk>`,
	);
	const frame = page.locator("zk=iframe").contentFrame();
	await frame.locator("zk=.z-combobox-button").click();
	const box = (await frame.locator("zk=.z-combobox").boundingBox())!;
	const comboboxBottom = box.y + box.height;
	const popup = frame.locator("zk=.z-combobox-popup");
	await expect
		.poll(async () => (await popup.boundingBox())?.y, {
			message: "the popup should open right below the input without covering it",
		})
		.toBeCloseTo(comboboxBottom, 2);
});
