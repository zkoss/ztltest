import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2306Test.scala.
test("B70-ZK-2306", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2306.zul

			Purpose:

			Description:

			History:
				Thu, May 22, 2014  4:09:59 PM, Created by jumperchen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<div height="1200px">scroll down to click the datebox and use keyboard to navigate the calendar with UP and DOWN, the browser's scrollbar won't be moved.</div>
			<datebox/>
		</zk>`,
	);
	// the datebox only shows moment after click
	// didn't work in ff
	await page.locator("zk=.z-datebox-button").click();
	const scrollTop = await measure(page.locator("body"), "scrollTop");
	const target = page.locator("zk=.z-datebox-input");
	await target.press("ArrowDown");
	await target.press("ArrowDown");
	await target.press("ArrowUp");
	await expect(measure(page.locator("body"), "scrollTop"), "browser's scrollbar shouldn't move.").toBe(scrollTop);
});
