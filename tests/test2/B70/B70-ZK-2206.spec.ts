import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2206Test.scala.
test("B70-ZK-2206", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2206.zul

			Purpose:

			Description:

			History:
				Mon, Mar 31, 2014  5:26:21 PM, Created by jumperchen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<zscript>
				Treechildren tc = new Treechildren();
				tc.setId("abc");
			</zscript>
			You should not see any java exception and then

			<button label="Click this to see the log with a word 'true'">
				<attribute name="onClick">
					tree.appendChild(tc);
					Clients.evalJavaScript("zk.log(zk.Widget.$('$abc') != null)");
				</attribute>
			</button>
			<tree id="tree"/>
		</zk>`,
	);
	await expect(page.locator("zk=.z-window-modal"), "no exception").toHaveCount(0);
	await page.locator("zk=.z-button").click();
	await expect(getZKLog(), "the log with a word 'true'").toContain("true");
});
