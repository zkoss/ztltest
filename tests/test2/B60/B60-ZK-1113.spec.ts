import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1113Test.scala.
test("B60-ZK-1113", async ({ page }) => {
	await runZTL(
		`<!--
		B60-ZK-1113.zul

			Purpose:

			Description:

			History:
				Mon, May 6, 2012 09:56:17 AM, Created by vincent

		Copyright (C) 2012 Potix Corporation. All Rights Reserved.
		-->
		<zk>
			<window id="win" apply="org.zkoss.zktest.test2.B60_ZK_1113_Composer">
				<div>
					1. ZK EE only
					2. open chosenbox and press 'ESC' key
					3. you should see nothing
				</div>
				<chosenbox id="cbx" width="500px" model="\${win$composer.getModel()}" emptyMessage="------------------"/>
			</window>
		</zk>`,
	);
	const cb = page.locator("zk=.z-chosenbox");
	await cb.click();
	await cb.locator("zkn=inp").press("Escape"); // its input
	await expect(cb, "you should see nothing").toHaveCount(0);
});
