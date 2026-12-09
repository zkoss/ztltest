import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_2716Test.scala.
test("B80-ZK-2716", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B80-ZK-2716.zul

			Purpose:

			Description:

			History:
				Tue, Apr 21, 2015  5:13:18 PM, Created by Chunfu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk xmlns:x="xhtml">
			<label multiline="true">
  1. click button 1 will change color to green and text to "green"
  2. click button 2 will change color to blue and text to "blue"
  </label>
			<x:div id="xdiv" style="color: red"
				textContent="red"/>
			<button id="btn1" label="1. style, 2. textContent"
				onClick='
					xdiv.setStyle("color: green");
					xdiv.setDynamicProperty("textContent", "green")'/>
			<button id="btn2" label="1. textContent, 2. style"
				onClick='
					xdiv.setDynamicProperty("textContent", "blue");
					xdiv.setStyle("color: blue");'/>
		</zk>`,
	);
	const div = page.locator("zk=#xdiv");
	await expect(div).toHaveText("red");
	await expect(div).toHaveAttribute("style", /red/);

	await page.locator("zk=.z-button").first().click(); // "1. style, 2. textContent"
	await expect(div).toHaveText("green");
	await expect(div).toHaveAttribute("style", /green/);

	await page.locator("zk=.z-button").last().click(); // "1. textContent, 2. style"
	await expect(div).toHaveText("blue");
	await expect(div).toHaveAttribute("style", /blue/);
});
