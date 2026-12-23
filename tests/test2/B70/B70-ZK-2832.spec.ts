import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2832Test.scala.
test("B70-ZK-2832", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2832.zul

			Purpose:

			Description:

			History:
				Fri Jul 31 12:04:29 CST 2015, Created by jumperchen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<label multiline="true">
        1. Please open "Test Selection issue"
        2. Please select "Child 1", it should be selected.
        2. Please select "Child 2", if it cannot be selected that's a bug.
    </label>
			<navbar id="navbar" orient="vertical" collapsed="false"
				onSelect="self.getSelectedItem().invalidate()">

				<nav label="Test Selection issue" iconSclass="z-icon-home">
					<navitem label="Child 1"/>
					<navitem label="Child 2"/>
					<navitem label="Child 3"/>
					<navitem label="Child 4"/>
					<navitem label="Child 5"/>
				</nav>
			</navbar>
		</zk>`,
	);
	const navitemContents = page.locator("zk=.z-navitem-content");
	const navitems = page.locator("zk=.z-navitem");
	// expand the navbar
	await page.locator("zk=.z-nav-content").click();
	// click the 1st item
	await navitemContents.nth(0).click();
	await waitResponse(); // the next click must come after the reply, which redraws "Child 1"
	// check 1st item is selected
	await expect(navitems.nth(0)).toContainClass("z-navitem-selected");
	// click the 2nd item
	await navitemContents.nth(1).click();
	// check 2nd item is selected
	await expect(navitems.nth(1)).toContainClass("z-navitem-selected");
});
