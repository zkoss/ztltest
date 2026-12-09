import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1905Test.scala.
test("B65-ZK-1905", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B65-ZK-1905.zul

			Purpose:

			Description:

			History:
				Fri, Aug 30, 2013  9:53:41 AM, Created by jumperchen

		Copyright (C) 2013 Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<zscript>
				List lst = Arrays.asList(new String[] { "first", "second", "third" });
				ListModel model = new ListModelList(lst);
			</zscript>
			<label multiline="true">
		1. Focus into the chosenbox the "--------" text should be removed.
		2. Focus out of the chosenbox the "-------" text should appear again.
		3. Focus in and select an item in the dropdown list.
		4. Remove that item you selected by clicking the close icon, and the "-------" text should not appear there (when focused)
		</label>
			<chosenbox id="cbx" width="500px" model="\${model}" emptyMessage="------------------"/>
		</zk>`,
	);
	const inp = page.locator("zk=.z-chosenbox").locator("zkn=inp"); // its input
	await inp.click();
	await expect(inp, "the '--------' text should be removed").not.toHaveValue(/-/);
	await blurField(inp);
	await expect(inp, "the '--------' text should appear again").toHaveValue(/-/);
	await inp.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await page.locator("zk=.z-chosenbox-option:eq(0)").click(); // "first"
	await page.locator("zk=.z-chosenbox-delete").click();
	await waitResponse(); // the check below must see the reply
	await expect(inp, "the '--------' text should not appear").not.toHaveValue(/-/);
});
