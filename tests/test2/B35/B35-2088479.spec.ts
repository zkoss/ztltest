import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2088479Test.scala.
test("B35-2088479", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B35-2088479.zul

		{{IS_NOTE
			Purpose:

			Description:

			History:
				Wed Sep  3 11:19:01 TST 2008, Created by Flyworld
		}}IS_NOTE

		Copyright (C) 2008 Potix Corporation. All Rights Reserved.

		{{IS_RIGHT
		}}IS_RIGHT
		-->
		<zk>
			<vbox>
				<label> 1.Click on the accordion tabbox, it shouldn't be
					dissected.</label>
			</vbox>
			<tabbox width="400px" orient="vertical">
				<tabs width="60px">
					<tab label="Tab 1"/>
					<tab label="Tab 2" selected="true"/>
				</tabs>
				<tabpanels>
					<tabpanel height="100px" style="background:yellow">This is panel
						1</tabpanel>
					<tabpanel height="100px" style="background:blue;overflow:auto">This is
						panel 2
						<div height="200px">---</div>The second panel
					</tabpanel>
				</tabpanels>
			</tabbox>
			<tabbox width="400px" mold="accordion">
				<tabs>
					<tab id="tab1" label="Tab 1"/>
					<tab id="tab2" label="Tab 2" selected="true"/>
				</tabs>
				<tabpanels>
					<tabpanel id="p1" height="100px" style="background:yellow">This is panel
						1</tabpanel>
					<tabpanel id="p2" height="100px" style="background:blue;overflow:auto">This is
						panel 2
						<div height="200px">---</div>The second panel
					</tabpanel>
				</tabpanels>
			</tabbox>
		</zk>`,
	);
	const tab1 = page.locator("zk=$tab1");
	const tab2 = page.locator("zk=$tab2");
	const content1 = page.locator("zk=$p1").locator("zk=.z-tabpanel-content");
	const content2 = page.locator("zk=$p2").locator("zk=.z-tabpanel-content");

	await tab1.click();
	await waitResponse(); // the slide leaves no mark when it ends, and a tab click is ignored until then

	// Panels 1 visible, 2 invisible
	await expect(content1).toBeVisible();
	await expect(content2).toBeHidden();

	await tab2.click();

	// Panels 2 visible, 1 invisible
	await expect(content2).toBeVisible();
	await expect(content1).toBeHidden();
});
