import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2773Test.scala.
test("B70-ZK-2773", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2773.zul

			Purpose:

			Description:

			History:
				Tue Jun  9 10:40:46 CST 2015, Created by jumperchen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<window border="normal" title="hello">
			Please click the datebox's icon to show the popup, and it shouldn't cover the datebox itself.
			<vlayout>
				<div height="800px">Welcome to ZK</div>
				<datebox format="dd/MM/yyyy" />
				<div height="1200px">Welcome to ZK</div>
			</vlayout>
		</window>`,
	);
	await page.locator("zk=.z-datebox-button").click();
	const pp = page.locator("zk=.z-datebox-popup");
	const input = page.locator("zk=@datebox");
	await expect(pp).toBeVisible(); // the popup has opened
	await expect
		.poll(async () => {
			const inputLeft = await measure(input, "offsetLeft");
			const inputTop = await measure(input, "offsetTop");
			const inputWidth = await measure(input, "width");
			const inputHeight = await measure(input, "height");
			const ppLeft = await measure(pp, "offsetLeft");
			const ppTop = await measure(pp, "offsetTop");
			const ppWidth = await measure(pp, "width");
			const ppHeight = await measure(pp, "height");
			// compare top left corner
			const tl =
				inputLeft > ppLeft && inputLeft < ppLeft + ppWidth && inputTop > ppTop && inputTop < ppTop + ppHeight;
			// compare top right corner
			const tr =
				inputLeft + inputWidth > ppLeft &&
				inputLeft + inputWidth < ppLeft + ppWidth &&
				inputTop > ppTop &&
				inputTop < ppTop + ppHeight;
			// compare bottom left corner
			const bl =
				inputLeft > ppLeft &&
				inputLeft < ppLeft + ppWidth &&
				inputTop + inputHeight > ppTop &&
				inputTop + inputHeight < ppTop + ppHeight;
			// compare bottom right corner
			const br =
				inputLeft + inputWidth > ppLeft &&
				inputLeft + inputWidth < ppLeft + ppWidth &&
				inputTop + inputHeight > ppTop &&
				inputTop + inputHeight < ppTop + ppHeight;
			return tl || tr || bl || br;
		})
		.toBe(false);
});
