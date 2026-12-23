import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2438Test.scala.
test("B70-ZK-2438", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-detail").click();
	await expect(page.locator("zk=@slider").filter({ visible: true })).toHaveCount(2); // the detail has opened
	const slider = page.locator("zk=.z-slider").last(); // the slider in the detail
	const sliderBtn = page.locator("zk=.z-slider-button").last(); // its knob
	const travel = (await prop(slider, "clientWidth")) - (await prop(sliderBtn, "offsetWidth"));
	const fromOneToTwo = Math.round((travel * (2 - 1)) / (4 - 1));

	await sliderBtn.hover();
	await dragAndDrop(sliderBtn, { x: fromOneToTwo, y: 0 });
	await expect(page.locator("zk=.z-cell>.z-label").last()).toHaveText("2"); // the value after "curpos:"
});
