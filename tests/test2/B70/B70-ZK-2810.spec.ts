import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2810Test.scala.
test("B70-ZK-2810", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2810.zul

			Purpose:

			Description:

			History:
				Wed Jul  8 10:59:41 CST 2015, Created by chunfu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<div>
			<label multiline="true">
	1. switch between each tab
	2. the height of tabpanel should adjust with the content
	</label>
			<tabbox orient="left" width="300px">
				<tabs width="100px">
					<tab label="Tab short" />
					<tab label="Tab long" />
					<tab label="Tab even longer" />
				</tabs>
				<tabpanels>
					<tabpanel>
						<div height="200px" style="background-color: red;"/>
					</tabpanel>
					<tabpanel>
						<div height="400px" style="background-color: green;"/>
					</tabpanel>
					<tabpanel>
						<div height="600px" style="background-color: blue;"/>
					</tabpanel>
				</tabpanels>
			</tabbox>
		</div>`,
	);
	const panels = page.locator("zk=.z-tabpanel");
	const contents = page.locator("zk=.z-tabpanel > .z-div");
	const tabs = page.locator("zk=.z-tab");
	const sameHeight = (n: number) => expectEqual(measure(panels.nth(n), "height"), measure(contents.nth(n), "height"));

	// init state, check 1st tabpanel have the same height as its content
	await sameHeight(0);
	// switch to 2nd tab
	await tabs.nth(1).click();
	await expect(panels.nth(1)).toBeVisible(); // the click's change has arrived
	// check 2nd tabpanel have the same height as its content
	await sameHeight(1);
	// switch to 3rd tab
	await tabs.nth(2).click();
	await expect(panels.nth(2)).toBeVisible(); // the click's change has arrived
	// check 3rd tabpanel have the same height as its content
	await sameHeight(2);
	// switch back to 1st tab
	await tabs.nth(0).click();
	await expect(panels.nth(0)).toBeVisible(); // the click's change has arrived
	// check 1st tabpanel have the same height as its content
	await sameHeight(0);
});
