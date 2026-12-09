import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2460Test.scala.
test("B70-ZK-2460", async ({ page }) => {
	await runZTL(
		`<!--
			B70-ZK-2460.zul

			Purpose:

			Description:

			History:
			Thu, Sep 24, 2014  10:30:22 AM, Created by jameschu

			Copyright (C)  Potix Corporation. All Rights Reserved.
		-->
		<zk>
			<label multiline="true">
		1. Move children quickly and several times, there are no exceptions will be rised.
	</label>
			<window id="demoWindow"
				apply="org.zkoss.zktest.test2.B70_ZK_2460_DemoComposer">
				<style>
					.h-inline-block { display: inline-block; _display: inline; }
				</style>
				<tree id="tree" width="300px" mold="paging" pageSize="4">
					<custom-attributes org.zkoss.zul.tree.maxRodPageSize="1" />
					<treecols>
						<treecol label="My Contact List" />
					</treecols>
				</tree>
			</window>
		</zk>`,
	);
	const fernando = page.locator("zk=.z-hlayout").first(); // the first contact
	const stanley = page.locator("zk=.z-hlayout").last(); // the last contact
	const startL = await measure(stanley, "positionLeft");
	const startT = await measure(stanley, "positionTop");
	const endT = await measure(fernando, "positionTop");

	await stanley.hover();
	for (let i = 0; i <= 10; i++) {
		const dragged = await stanley.textContent();
		await stanley.dragTo(fernando, {
			sourcePosition: { x: startL, y: startT },
			targetPosition: { x: startL, y: endT },
		});
		await expect(fernando).toHaveText(dragged!); // the drop has arrived
		await expect(page.locator("zk=.z-messagebox-error")).toHaveCount(0);
	}
});
