import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2904376Test.scala.
test("B36-2904376", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B36-2904376.zul

			Purpose:

			Description:

			History:
				Fri Nov 27 16:33:02     2009, Created by jumperchen

		Copyright (C) 2009 Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<window id="win1" border="normal" mode="overlapped" left="180px" top="20px" title="parent window" width="850px"  height="650" closable="true" sizable="true">
				<button label="Click Me and then resize the child window, it should be correctly resized.">
					<attribute name="onClick"><![CDATA[
						Window win = new Window();
						win.setId("win2");
						win.setWidth("200px");
						win.setHeight("200px");
						win.setTitle("child window");
						win.setBorder("normal");
						win.doOverlapped();
						win.setSizable(true);
						win.setLeft("20px");
						win.setTop("20px");
						win1.appendChild(win);
					]]></attribute>
				</button>
				<div height="600px">
				</div>
				<attribute name="onClose"><![CDATA[
					event.stopPropagation();
				]]></attribute>
			</window>
		</zk>`,
	);
	// Click button
	await page.locator("zk=@button").click();
	// Get Window
	const win2 = page.locator("zk=$win2");
	const w = await measure(win2, "outerWidth");
	const h = await measure(win2, "outerHeight");
	// 3 px inside the bottom and right edges, in the resize border: at h or w a pointer presses what is behind
	const dim = { x: Math.trunc(w / 2), y: h - 3 };
	const dim2 = { x: Math.trunc(w / 2), y: h * 2 - 3 };
	const dim3 = { x: w - 3, y: Math.trunc(h / 2) };
	const dim4 = { x: w * 2 - 3, y: Math.trunc(h / 2) };
	// Vertical resize
	await dragdropTo(win2, dim, dim2);
	await expect(measure(win2, "height")).not.toBe(h);
	// Horizontal resize
	await dragdropTo(win2, dim3, dim4);
	await expect(measure(win2, "width")).not.toBe(w);
});
