import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2553Test.scala.
test("B70-ZK-2553", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2553.zul

			Purpose:

			Description:

			History:
				Mon, Jan 26, 2015  2:27:19 PM, Created by Chunfu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<label multiline="true">
	1. load this page without js error
	</label>
			<grid>
				<frozen columns="1"/>
				<columns>

				</columns>
				<rows>
				</rows>
			</grid>
		</zk>`,
	);
	await expect(page.locator("zk=.z-error")).toBeHidden();
});
