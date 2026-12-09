import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2750Test.scala.
test("B70-ZK-2750", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2750.zul

			Purpose:

			Description:

			History:
				Thu Jun  4 17:48:53 CST 2015, Created by chunfu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<label multiline="true">
	1. click each button in IE
	2. the width of West won't change
	</label>
			<borderlayout id="borderLayout">
				<west>
					<vlayout>
						resize the browserwindow, or pressing any of the buttons will move the separator 1px to the right
						<button label="invalidate center" onClick="center.invalidate();"/>
						<button label="invalidate borderlayout" onClick="borderLayout.invalidate();"/>
						<button label="resize borderlayout" onClick="Clients.resize(borderLayout);"/>
					</vlayout>
				</west>
				<center id="center">
				</center>
			</borderlayout>
		</zk>`,
	);
	const buttons = page.locator("zk=@button"); // "invalidate center", "invalidate borderlayout", "resize borderlayout"
	const west = page.locator("zk=@west");
	const beginWidth = await measure(west, "width");
	for (let i = 0; i <= 2; i++) {
		for (let j = 0; j <= 5; j++) {
			await buttons.nth(i).click();
			await waitResponse(); // a reply can redraw the buttons under the next click; the check must see the last
		}
	}
	await expect(measure(west, "width")).toBe(beginWidth);
});
