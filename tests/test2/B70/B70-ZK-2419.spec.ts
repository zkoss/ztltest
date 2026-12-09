import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2419Test.scala.
test("B70-ZK-2419", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2419.zul

			Purpose:

			Description:

			History:
				Wed, Sep 03, 2014  1:54:33 PM, Created by jumperchen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			Please drag the silder to 3.5 value, and it should stay at 3.5 value and its tooltip should be 3.5 as well
			<zscript>
				public class SliderDoubleVM {
					double potentialRisk = 2.0;
					public void setPotentialRisk(double potentialRisk) {
						this.potentialRisk = potentialRisk;
					}
					public double getPotentialRisk() {
						return potentialRisk;
					}
				}
			</zscript>
			<div apply="org.zkoss.bind.BindComposer"
				viewModel="@id('vm')@init('SliderDoubleVM')">
				<slider mode="decimal" maxpos="5.0" step="0.5"
					curpos="@bind(vm.potentialRisk)" />
				<label value="@load(vm.potentialRisk)"></label>
			</div>
		</zk>`,
	);
	const sliderBtn = page.locator("zk=.z-slider-button");

	await sliderBtn.hover();
	const travel = (await prop(page.locator("zk=.z-slider"), "clientWidth")) - (await prop(sliderBtn, "offsetWidth"));
	const fromTwoToThreeAndAHalf = Math.round((travel * (3.5 - 2)) / 5);
	await dragAndDrop(sliderBtn, { x: fromTwoToThreeAndAHalf, y: 0 });
	await expect(page.locator("zk=.z-label").last()).toHaveText("3.5"); // the label bound to the slider
	await expect(sliderBtn).toHaveAttribute("title", "3.5");
});
