import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2619Test.scala.
test("B70-ZK-2619", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2619.zul

			Purpose:

			Description:

			History:
				Tue, Mar 03, 2015 11:00:06 AM, Created by JamesChu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<label multiline="true">
	1. click two buttons separately
	2. both errorbox will show up
	</label>
			<button label="Wrong value" onClick='throw new WrongValueException(textbox1, "error message");'/>
			<textbox id="textbox1" multiline="true"/>
			<hlayout>
				<button label="Wrong value" onClick='throw new WrongValueException(textbox2, "error message");'/>
				<textbox id="textbox2" multiline="true"/>
			</hlayout>
		</zk>`,
	);
	const btn = page.locator("zk=@button");
	await btn.nth(0).click(); // textbox1's "Wrong value"
	await btn.nth(1).click(); // textbox2's "Wrong value"
	await expect(page.locator("zk=.z-errorbox.z-errorbox-open")).toHaveCount(2);
});
