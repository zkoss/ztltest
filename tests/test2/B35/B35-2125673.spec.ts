import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2125673Test.scala.
test("B35-2125673", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B35-2125673.zul

		{{IS_NOTE
			Purpose:

			Description:

			History:
				Wed Sep 24 16:38:32     2008, Created by jumperchen
		}}IS_NOTE

		Copyright (C) 2008 Potix Corporation. All Rights Reserved.

		{{IS_RIGHT
		}}IS_RIGHT
		-->
		<zk>
			Please click the "fruits" title, and then the groupbox should not be closed.
			<groupbox id="gb" width="300px" closable="false">
				<caption image="/test2/img/inet.png" label="fruits"/>
				<radiogroup onCheck="fruit.value = self.selectedItem.label">
					<radio label="Apple"/>
					<radio label="Orange"/>
					<radio label="Grape"/>
				</radiogroup>
			</groupbox>
		</zk>`,
	);
	const title = page.locator("zk=@caption");
	const group = page.locator("zk=@groupbox").locator("zkn=cave"); // its content

	// 1 - click title
	await title.click();
	await waitResponse(); // the checks below must see any close the click starts

	// 2 - Verify groupbox not closed
	await expect(group).toHaveCount(1);
	await expect(group).toBeVisible();
});
