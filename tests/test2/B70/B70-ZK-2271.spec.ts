import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2271Test.scala.
test("B70-ZK-2271", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2271.zul

			Purpose:

			Description:

			History:
				Wed, May 07, 2014 11:21:17 AM, Created by jumperchen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			Please click the button, and then it should not show any JS error.
			<button label="Invalidate Listheader" onClick="listhead.invalidate()"/>
			<listbox>
				<listhead id="listhead">
					<listheader label="Column 1" hflex="min"/>
				</listhead>
			</listbox>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
