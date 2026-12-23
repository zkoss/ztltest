import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2077167Test.scala.
test("B35-2077167", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B35-2077167.zul

		{{IS_NOTE
			Purpose:

			Description:

			History:
				Wed Aug 27 16:10:00 TST 2008, Created by jumperchen
		}}IS_NOTE

		Copyright (C) 2008 Potix Corporation. All Rights Reserved.

		{{IS_RIGHT
		}}IS_RIGHT
		-->
		<zk>
			1.Please click the "Minimize" icon of the window, and then click the "visible" button.
			<separator/>
			2. The window appears, that is correct.
			<button id="btn" onClick="minmaxWin.setVisible(true);" label="visible"/>
			<window id="minmaxWin" width="300px" title="test caption window"
				minimizable="true" border="normal">
			</window>
		</zk>`,
	);
	const minmaxWin = page.locator("zk=$minmaxWin");

	// click minimize button
	await minmaxWin.locator("zkn=min").click(); // its minimize button

	// Window is minimized
	await expect(minmaxWin).toBeHidden();

	// click visible button
	await page.locator("zk=$btn").click();

	// Window is visible
	await expect(minmaxWin).toBeVisible();
});
