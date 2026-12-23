import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2818Test.scala.
test("B70-ZK-2818", async ({ page }) => {
	await runZTL(
		`<!--
		B70-ZK-2818.zul

			Purpose:

			Description:

			History:
				Thu Jul 23 11:00:37 CST 2015, Created by jameschu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<window apply="org.zkoss.zktest.test2.B70_ZK_2818">
			<label>Refresh several times, you should not see "I am busy" holding still</label>
			<timer id="timer" delay="1000" repeats="true" />
			<label>outer component</label>
		</window>`,
	);
	await expect(page.locator("zk=.z-apply-loading")).toHaveCount(0);
});
