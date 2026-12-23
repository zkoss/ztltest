import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2331Test.scala.
// Not ignored on iOS: the ignore was for a test-tool problem.
test("B70-ZK-2331", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2331.zul

			Purpose:

			Description:

			History:
				Mon, Jun 18, 2014  16:55:12 PM, Created by jerrychen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<vbox>
			<div style="height: 1000px;">
				1. ensure that the content is large than viewport.
				<separator></separator>
				2. click combobox at the bottom. if popup overlaps the input, it's a bug.
			</div>
			<groupbox>
				<panel style="height:400px">
					<panelchildren>
						<div style="height: 350px;"></div>
						<combobox id="cmbColor">
							<comboitem label="testA" height="25px"/>
							<comboitem label="testB" height="25px"/>
							<comboitem label="testC" height="25px"/>
							<comboitem label="testD" height="25px"/>
						</combobox>
					</panelchildren>
				</panel>
			</groupbox>
		</vbox>`,
	);
	await page.locator("zk=.z-combobox-button").click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and the measures below need it done
	const comboboxTop = (await page.locator("zk=@combobox").boundingBox())!.y;
	const popup = page.locator("zk=.z-combobox-popup");
	await expect
		.poll(
			async () => {
				const box = (await popup.boundingBox())!;
				return box.y + box.height;
			},
			{ message: "the popup should not overlap the input" },
		)
		.toBeLessThanOrEqual(comboboxTop + 1);
});
