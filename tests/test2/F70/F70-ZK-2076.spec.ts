import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F70/F70_ZK_2076Test.scala.
test("F70-ZK-2076", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>
		<!--
		F70-ZK-2076.zul

			Purpose:

			Description:

			History:
				Wed, June 19, 2014  5:56:04 PM, Created by jerrychen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<window apply="org.zkoss.zktest.test2.F70_ZK_2076">
			<div>
				1. click each test with clean first. if text1 and text2 are not
				like expected result, that's a bug.
			</div>
			<div>
				text1:
				<textbox id="t1" />
			</div>
			<div>
				text2:
				<textbox id="t2" />
			</div>
			<div>
				<button id="b1" label="test1" />
				expceted:
					text1: [test1]
					text2: []
			</div>
			<div>
				<button id="b2" label="test2" />
				expceted:
					text1: [test1]
					text2: [test2]
			</div>
			<div>
				<button id="b3" label="test3" />
				expceted:
					text1: [test1]
					text2: [test3]
			</div>
			<div>
				<button id="b4" label="test4" />
				expceted:
					text1: [test1]
					text2: [test4]
			</div>
			<div>
				<button id="b5" label="test5" />
				expceted:
					text1: [test1]
					text2: []
			</div>
			<div>
				<button id="b6" label="test6" />
				expceted:
					text1: [test1]
					text2: [test6]
			</div>
			<div>
				<button id="clean" label="clean" />
			</div>
		</window>`,
	);
	const t1 = page.locator("zk=$t1");
	const t2 = page.locator("zk=$t2");
	await page.locator("zk=$b1").click();
	await expect(t1).toHaveValue("test1");
	await expect(t2).toHaveValue("");
	for (const [b, text2] of [["b2", "test2"], ["b3", "test3"], ["b4", "test4"], ["b5", ""], ["b6", "test6"]]) {
		await page.locator("zk=$clean").click();
		await expect(t1).toHaveValue(""); // the click's change has arrived
		await page.locator(`zk=$${b}`).click();
		await expect(t1).toHaveValue("test1");
		await expect(t2).toHaveValue(text2);
	}
});
