import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1877Test.scala.
test("B65-ZK-1877", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B65-ZK-1877.zul

			Purpose:

			Description:

			History:
				Thu, Aug 01, 2013  9:40:21 AM, Created by jumperchen

		Copyright (C) 2013 Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<label multiline="true">
1. Please drag the slider to the right-most.
2. Please drag the slider to the left-most.
3. You should see the curpos stays in 0, not 1.
</label>
			<grid>
				<rows>
					<row>
						<cell width="70px">
							<label value="curpos:" />
							<label id="lblAlpha" />
						</cell>
						<cell>
							<slider id="slider" onScroll="lblAlpha.setValue(String.valueOf(self.getCurpos()))" />
						</cell>
					</row>
				</rows>
			</grid>
		</zk>`,
	);
	const btn = page.locator("zk=.z-slider-horizontal").locator("zkn=btn"); // its knob
	await dragAndDrop(btn, { x: 220, y: 0 });
	await dragAndDrop(btn, { x: -220, y: 0 });

	await expect(
		page.locator("zk=.z-label:contains(curpos:) + .z-label"),
		"You should see the curpos stays in 0",
	).toContainText("0");
});
