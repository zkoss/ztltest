import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2150591Test.scala.
test("B35-2150591", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B35-2150591.zul

		{{IS_NOTE
			Purpose:

			Description:

			History:
				Tue Oct  7 11:02:50     2008, Created by jumperchen
		}}IS_NOTE

		Copyright (C) 2008 Potix Corporation. All Rights Reserved.

		{{IS_RIGHT
		}}IS_RIGHT
		-->
		<zk>
			<listbox id="lb" width="200px">
				<listgroup label="Listgroup" id="lg"/>
				<listitem label="Listitem"/>
				<listgroupfoot id="lgf" label="Listgroupfoot"/>
				<listgroup label="Listgroup" id="lg2"/>
				<listitem label="Listitem"/>
			</listbox>
			<button id="but1" label="After click me, Listgroupfoot should be replaced" onClick='if (lgf != lb.getLastChild()) lb.insertBefore(lgf, null); else lb.insertBefore(lgf, lg2);'/>
			<button id="but2" label="After click me, Listgroup and Listgroupfoot should be removed" onClick='lg.detach(); lg2.detach();'/>
			<grid width="200px">
				<rows id="rs">
					<group label="Group" id="g"/>
					<row><label value="Row"/></row>
					<groupfoot id="gf" label="Groupfoot"/>
					<group id="g2" label="Group" />
					<row><label value="Row"/></row>
				</rows>
			</grid>
			<button id="but3" label="After click me, Groupfoot should be replaced" onClick='if (gf != rs.getLastChild()) rs.insertBefore(gf, null); else rs.insertBefore(gf, g2);'/>
			<button id="but4" label="After click me, Group and Groupfoot should be removed" onClick='g.detach(); g2.detach();'/>
		</zk>`,
	);

	// 1 - Listgroupfoot replaced
	await page.locator("zk=$but1").click();

	await expect(attr(lastChild(page.locator("zk=$lb")), "id")).toBe("lgf");

	// 2 - Listgroup & Listfoot removed
	await page.locator("zk=$but2").click();

	await expect(page.locator("zk=.z-listgroup")).toHaveCount(0);
	await expect(page.locator("zk=.z-listgroupfoot")).toHaveCount(0);

	// 3 - Groupfoot replaced
	await page.locator("zk=$but3").click();

	await expect(attr(lastChild(page.locator("zk=$rs")), "id")).toBe("gf");

	// 4 - Group & groupfoot replaced
	await page.locator("zk=$but4").click();

	await expect(page.locator("zk=.z-group")).toHaveCount(0);
	await expect(page.locator("zk=.z-groupfoot")).toHaveCount(0);
});
