import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2398Test.scala.
test("B70-ZK-2398", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2398.zul

			Purpose:

			Description:

			History:
				Tue, Aug 12, 2014  3:51:43 PM, Created by jumperchen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<label multiline="true">
	1. Click on tree column to sort.
	2. It is bug if not see sort icon on tree column.
	</label>
			<tree id="tree" rows="5">
				<treecols sizable="true">
					<treecol label="Name" sort="auto" />
					<treecol label="Description" sort="auto" />
				</treecols>
				<treechildren>
					<treeitem>
						<treerow>
							<treecell label="Item 1" />
							<treecell label="Item 1 description" />
						</treerow>
					</treeitem>
					<treeitem>
						<treerow>
							<treecell label="Item 2" />
							<treecell label="Item 2 description" />
						</treerow>
						<treechildren>
							<treeitem>
								<treerow>
									<treecell label="Item 2.1" />
								</treerow>
							</treeitem>
							<treeitem>
								<treerow>
									<treecell label="Item 2.2" />
									<treecell
										label="Item 2.2 is something who cares" />
								</treerow>
							</treeitem>
						</treechildren>
					</treeitem>
					<treeitem label="Item 3" />
				</treechildren>
				<treefoot>
					<treefooter label="Count" />
					<treefooter label="Summary" />
				</treefoot>
			</tree>
		</zk>`,
	);
	let clickTarget = page.locator("zk=@treecol").nth(0); // the Name column
	await clickTarget.click();

	await expect(page.locator("zk=.z-icon-caret-up"), "we should see the caret-up icon.").toHaveCount(1);
	await clickTarget.click();
	await expect(page.locator("zk=@treerow").first()).toContainText("Item 3"); // the descending sort has arrived

	clickTarget = page.locator("zk=@treecol").nth(1); // the Description column
	await clickTarget.click();
	await expect(page.locator("zk=.z-icon-caret-up"), "we should see the caret-up icon.").toHaveCount(1);
});
