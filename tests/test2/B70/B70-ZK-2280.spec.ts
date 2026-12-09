import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2280Test.scala.
test("B70-ZK-2280", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2280.zul

			Purpose:

			Description:

			History:
				Wed, May 07, 2014  5:06:20 PM, Created by jumperchen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<paging id="pag" width="500px" pageSize="10" totalSize="12" sclass="floatright" pageIncrement="1" detailed="true" onPaging=""/>
			Please click the following buttons, and the detail text of the paging bar at the right side will be updated.
			<button id="plus" onClick="pag.setTotalSize(pag.getTotalSize() + 1);" label="+"/>
			<button id="minus" onClick="pag.setTotalSize(pag.getTotalSize() - 1);" label="-"/>
		</zk>`,
	);
	const plus = page.locator("zk=$plus");
	const minus = page.locator("zk=$minus");

	await plus.click();
	await minus.click();
	await minus.click();

	await expect(
		attr(page.locator("zk=@paging"), "TotalSize"),
		"the detail text of the paging bar should be updated",
	).toBe(11);
});
