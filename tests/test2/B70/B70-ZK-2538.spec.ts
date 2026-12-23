import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2538Test.scala.
test("B70-ZK-2538", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2538.zul

			Purpose:

			Description:

			History:
				Tue, Jan 20, 2015 11:24:48 AM, Created by hanhsu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<label multiline="true">
		1. Open the page
		2. Mavigate to the last page
		3. Click the "Simulate content changed" button in the first row"
		There should not be any JS error shown
	</label>
			<zscript><![CDATA[
				List items = Collections.nCopies(50000, "test");
			]]></zscript>
			<tree mold="paging" pageSize="2">
				<treecols>
					<treecol label="Column 1" />
					<treecol label="Column 2" />
				</treecols>
				<treechildren>
					<treeitem forEach="\${items}">
						<treerow>
							<treecell label="\${forEachStatus.index}"/>
							<treecell>
								<button label="Simulate content changed (detach)">
									<attribute name="onClick"><![CDATA[
										Treerow row = (Treerow) self.parent.parent;
										Treeitem item = row.getParent();
										row.detach();
										item.appendChild(row);
									]]></attribute>
								</button>
							</treecell>
						</treerow>
					</treeitem>
				</treechildren>
			</tree>
		</zk>`,
	);
	await page.locator("zk=.z-paging-button.z-paging-last").click();
	await expect(page.locator('zk=@treecell[label="49998"]')).toBeVisible(); // the last page has arrived
	await page.locator("zk=.z-button").nth(0).click(); // the first row's "Simulate content changed (detach)"
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toBeHidden();
});
