import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2694Test.scala.
test("B70-ZK-2694", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2694.zul

			Purpose:

			Description:

			History:
				Tue Jun  9 09:26:34 CST 2015, Created by jumperchen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<custom-attributes org.zkoss.zul.nativebar="false"/>
			<borderlayout height="400px" width="600px">
				<west size="150px">
					<label multiline="true">
						1. Please click the first "div toggle tree on click"
						2. Open tree item "1", "1.1", "2" and then close "1"
						3. Open tree item "2.1" and then open "1"
						4. You should see a scrollbar appears
					</label>
				</west>
				<center autoscroll="true" id="center">
					<grid id="grid">
						<rows>
							<row>
								<cell>
									<div onClick="inc1.setVisible(!inc1.isVisible())">div toggle tree on click</div>
									<include src="test2/B70-ZK-2694_1.zul" id="inc1" visible="false"/>
								</cell>
							</row>
							<row>
								<cell>
									<div onClick="inc2.setVisible(!inc2.isVisible())">div toggle tree on click</div>
									<include src="test2/B70-ZK-2694_1.zul" id="inc2" visible="false"/>
								</cell>
							</row>
							<row>
								<cell>
									<div onClick="inc3.setVisible(!inc3.isVisible())">div toggle tree on click</div>
									<include src="test2/B70-ZK-2694_1.zul" id="inc3" visible="false"/>
								</cell>
							</row>
						</rows>
					</grid>
				</center>
				<east size="150px">
				</east>
			</borderlayout>

		</zk>`,
	);
	await page.locator("zk=@div").first().click(); // the first "div toggle tree on click"
	const icon1 = page.locator('zk=.z-treecell :contains("1")').locator("zk=.z-tree-icon").first(); // item 1's open icon
	await icon1.click();
	// item 1.1's open icon
	await page.locator('zk=.z-treecell :contains("1.1")').locator("zk=.z-tree-icon").first().click();
	await expect(page.locator('zk=.z-treerow:contains("1.1.1")')).toBeVisible(); // item 1.1 has opened
	// item 2's open icon
	await page.locator('zk=.z-treecell :contains("2")').locator("zk=.z-tree-icon").last().click();
	await expect(page.locator('zk=.z-treerow:contains("2.1")').first()).toBeVisible(); // item 2's children have arrived
	await icon1.click();
	// item 2.1's open icon
	await page.locator('zk=.z-treecell :contains("2.1")').locator("zk=.z-tree-icon").first().click();
	await icon1.click();
	await expect(hasVScrollbar(page.locator("zk=@center"))).toBe(true);
});
