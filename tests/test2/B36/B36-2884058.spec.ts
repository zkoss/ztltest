import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2884058Test.scala.
test("B36-2884058", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B36-2884058.zul

			Purpose:

			Description:

			History:
				Fri Oct 23 14:30:13 TST 2009, Created by sam

		Copyright (C) 2009 Potix Corporation. All Rights Reserved.

		-->
		<window>
			<vbox>
				<label>Error in calendar component in IE and Opera.</label>
				<label>1.Click on datebox's icon, it will popop a Calendar</label>
				<label>2.Compare these 2 Calendar, look the same is correct</label>
			</vbox>
			<hbox>
				<datebox/>
				<separator orient="vertical" width="50px"/>
				<calendar/>
			</hbox>
		</window>`,
	);
	const datebox = page.locator("zk=.z-datebox");

	// Click date button
	await datebox.locator("zkn=btn").click(); // its drop-down button

	// Get Calendars
	const c0 = page.locator("zk=.z-calendar:eq(0)");
	const c1 = page.locator("zk=.z-calendar:eq(1)");

	// Verify equals
	await expect
		.poll(async () => {
			// Get Calendars HTML
			const html0 = await prop(c0, "textContent");
			const html1 = await prop(c1, "textContent");
			return html0 === html1;
		})
		.toBe(true);
});
