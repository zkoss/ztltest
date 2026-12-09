import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2827Test.scala.
test("B70-ZK-2827", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2827.zul

			Purpose:

			Description:

			History:
				Mon Aug  3 09:52:49 CST 2015, Created by jumperchen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<div apply="org.zkoss.zktest.test2.B70_ZK_2827">
				<button id="addContainer" label="Click Me"/>
			</div>
		</zk>`,
	);
	const buttons = page.locator("zk=button");
	const errors = page.locator("zk=.z-messagebox-error, .z-errorbox, .z-error"); // an error dialog, box or JS error
	// click the 1st button
	await page.locator("zk=$addContainer").click();
	// click the 2nd button (just added by clicking the 1st button)
	await buttons.nth(1).click();
	await expect(buttons).toHaveCount(1); // the click's change has arrived
	// bug is fixed if there are no error
	await expect(errors).toHaveCount(0);
});
