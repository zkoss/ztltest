import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2628Test.scala.
test("B70-ZK-2628", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2628.zul

			Purpose:

			Description:

			History:
				Mon Aug  3 12:25:47 CST 2015, Created by jumperchen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<window border="normal" title="Combobox with Icons should be showing">
				<vbox>

					Combobox without icon:
					<combobox>
						<comboitem  label="Simple and Rich" />
						<comboitem  label="Cool!" />
						<comboitem  label="Thumbs Up!" />
					</combobox>
					Combobox:
					<combobox>
						<comboitem  iconSclass="z-icon-caret-down" label="Simple and Rich" />
						<comboitem  iconSclass="z-icon-caret-down" label="Cool!" />
						<comboitem  iconSclass="z-icon-caret-down" label="Thumbs Up!" />
					</combobox>
					Combobox with description:
					<combobox>
						<comboitem  iconSclass="z-icon-caret-down" label="Simple and Rich"
							description="The simplest way to make Web applications rich" />
						<comboitem  iconSclass="z-icon-caret-down" label="Cool!"
							description="The coolest technology" />
						<comboitem  iconSclass="z-icon-caret-down" label="Ajax and RIA"
							description="Rich Internet Application by Ajax" />
					</combobox>
					Combobox with description and icons:
					<combobox>
						<comboitem  iconSclass="z-icon-caret-down" label="Simple and Rich" image="/img/Centigrade-Widget-Icons/GoldBar-32x32.gif"
							description="The simplest way to make Web applications rich" />
						<comboitem  iconSclass="z-icon-caret-down" label="Cool!" image="/img/Centigrade-Widget-Icons/CogwheelEye-32x32.gif"
							description="The coolest technology" />
						<comboitem  iconSclass="z-icon-caret-down" label="Ajax and RIA" image="/img/Centigrade-Widget-Icons/WindowGlobe-32x32.gif"
							description="Rich Internet Application by Ajax" />
					</combobox>
				</vbox>

			</window>
		</zk>`,
	);
	const button = page.locator("zk=.z-combobox-button"); // each Combobox's drop-down button, top to bottom
	// the first item of the open popup: its text, its icon and its image
	const text = page.locator("zk=.z-combobox-popup.z-combobox-open .z-comboitem-text").nth(0);
	const icon = page.locator("zk=.z-combobox-popup.z-combobox-open .z-comboitem-icon").nth(0);
	const image = page.locator("zk=.z-combobox-popup.z-combobox-open .z-comboitem-image").nth(0);
	// open the 1st combobox
	await button.nth(0).click();
	await waitResponse(); // the slide leaves no mark when it ends, and the button ignores a click until then
	// check the combobox popup menu have only text
	await expect(text).not.toHaveText("");
	await expect(image.locator(":scope > *")).toHaveCount(0);
	// close the 1st combobox
	await button.nth(0).click();
	// open the 2nd combobox
	await button.nth(1).click();
	await waitResponse(); // the slide leaves no mark when it ends, and the button ignores a click until then
	// check the combobox popup menu have text and icon
	await expect(text).not.toHaveText("");
	await expect(icon.locator(":scope > *")).toHaveCount(1);
	// close the 2nd combobox
	await button.nth(1).click();
	// open the 3rd combobox
	await button.nth(2).click();
	await waitResponse(); // the slide leaves no mark when it ends, and the button ignores a click until then
	// check the combobox popup menu have text and icon
	await expect(text).not.toHaveText("");
	await expect(icon.locator(":scope > *")).toHaveCount(1);
	// close the 3rd combobox
	await button.nth(2).click();
	// open the 4th combobox
	await button.nth(3).click();
	await waitResponse(); // the slide leaves no mark when it ends, and the button ignores a click until then
	// check the combobox popup menu have text, icon, and image
	await expect(text).not.toHaveText("");
	await expect(icon.locator(":scope > *")).toHaveCount(1);
	await expect(image.locator(":scope > *")).toHaveCount(1);
	// close the 4th combobox
	await button.nth(3).click();
});
