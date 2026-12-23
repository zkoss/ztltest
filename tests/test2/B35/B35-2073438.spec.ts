import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2073438Test.scala.
test("B35-2073438", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>
		<?page title="Welcome to ZK Demo"?>
		<!--
			index.zul {{IS_NOTE Purpose: Description: History: Thu May 11 17:24:33
			2006, Created by tomyeh }}IS_NOTE Copyright (C) 2006 Potix
			Corporation. All Rights Reserved. {{IS_RIGHT }}IS_RIGHT
		-->
		<window title="Menu Demo" border="normal" id="win">
			<label id="label" value='Please scroll down to click the menu item "Dynamically Attribute" the window should not scroll top automatically'/>
			<div height="1000px"> 123</div>
			<window>
				<menubar>
					<menu label="Dynamically Attribute" id="dynamic">
						<menupopup>
						</menupopup>
					</menu>
				</menubar>
			</window>
		</window>`,
	);
	// Dynamic menu
	const menu = page.locator("zk=$dynamic");
	const html = page.locator("html");

	// Scroll down
	await menu.focus();
	await menu.scrollIntoViewIfNeeded();

	const top = await measure(html, "scrollTop");

	// Dynamic menu click
	await menu.click();
	await waitResponse(); // the check below must see the reply

	// Verify if scroll if down
	await expect(measure(html, "scrollTop")).toBe(top);
});
