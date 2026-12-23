import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2268Test.scala.
test("B70-ZK-2268", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2268.zul

			Purpose:

			Description:

			History:
				Thu, Jul 23, 2015  3:47:34 PM, Created by jameschu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<window height="100%" width="100%" position="center, center">
				<label multiline="true">
					1.press button
					2.press the two buttons (IE 8~10)
					3.you should see the second popup messagebox on the topmost
				</label>
				<button label="Open Modal Window">
					<attribute name="onClick">
						((Window) Executions.createComponents("/test2/B70-ZK-2268-1.zul",self.getParent(),null)).doModal();
					</attribute>
				</button>
			</window>
		</zk>`,
	);
	// open modal window
	await page.locator("zk=button").first().click();
	// click the left button in the 1st popup
	await page.locator("zk=.z-toolbarbutton").click();
	// dismiss the 2nd popup, if the popup is not the top most, there will be exceptions
	await page.locator("zk=.z-messagebox-button.z-button").click();
	// click the right button in the 1st popup
	await page.locator("zk=.z-button").nth(1).click();
	// dismiss the 2nd popup, if the popup is not the top most, there will be exceptions
	await page.locator("zk=.z-messagebox-button.z-button").click();
});
