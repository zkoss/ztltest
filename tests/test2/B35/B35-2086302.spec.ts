import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2086302Test.scala.
test("B35-2086302", async ({ page }) => {
	await runZTL();
	// the width (or height) a layout's west, center and east (or north, center and south) regions and splitters fill
	const filled = (layout: Locator, side: "width" | "height") =>
		evaluateWidget(
			layout,
			(w, side) =>
				(side === "width" ? [w.west, w.center, w.east] : [w.north, w.center, w.south])
					.filter((region) => region)
					.flatMap((region) => [region.$n("real"), region.$n("split")])
					.filter((part) => part)
					.reduce((sum, part) => sum + part.getBoundingClientRect()[side], 0),
			side,
		);

	// click open button
	await page.locator("zk=$bt1").click();
	await waitResponse(); // the groupbox's slide leaves no mark when it ends, and the sizes below are read once

	const bl1 = page.locator("zk=$bl1");
	await expect(bl1).toBeVisible();
	const bl1h = await measure(bl1, "height");
	expect(bl1h).toBe(500);

	const bl2 = page.locator("zk=$bl2");
	const bl2w = await measure(bl2, "width");
	// Verify dimensions 25%, 25%, 50%
	const w2Body = page.locator("zk=$w2").locator("xpath=.."); // its west region's body
	await expectEqualWithin(Math.trunc(bl2w * 0.25), measure(w2Body, "outerWidth"), 1);

	const northLayoutWidth = await prop(bl2, "offsetWidth");
	await expect
		.poll(async () => Math.abs((await filled(bl2, "width")) - northLayoutWidth), {
			message: "the north layout's center should take the rest of its width",
		})
		.toBeLessThanOrEqual(1);

	const e2Body = bl2.locator("zk=@east").locator("zkn=cave"); // its east region's body
	await expectEqualWithin(Math.trunc(bl2w * 0.5), measure(e2Body, "outerWidth"), 1);

	// Verify no border
	const bl2east = bl2.locator("zk=@east");
	await expect(bl2east).toHaveCSS("border-top-width", "0px");
	await expect(bl2east).toHaveCSS("border-left-width", "0px");
	await expect(bl2east).toHaveCSS("border-right-width", "0px");
	await expect(bl2east).toHaveCSS("border-bottom-width", "0px");

	const bl3 = page.locator("zk=$bl3");
	const bl3w = await measure(bl3, "width");
	// Verify dimensions 30%, 40%, 30%
	const w3Body = page.locator("zk=$w3").locator("xpath=.."); // its west region's body
	await expect(measure(w3Body, "outerWidth")).toBe(Math.trunc(bl3w * 0.3));

	const centerLayoutWidth = await prop(bl3, "offsetWidth");
	await expect
		.poll(async () => Math.abs((await filled(bl3, "width")) - centerLayoutWidth), {
			message: "the center layout's center should take the rest of its width",
		})
		.toBeLessThanOrEqual(1);

	await expect(bl3.locator("zk=.z-center"), "the center layout's center should keep its border").not.toContainClass(
		"z-center-noborder",
	);

	const e3Body = page.locator("zk=$e3").locator("xpath=.."); // its east region's body
	await expectEqualWithin(Math.trunc(bl3w * 0.3), measure(e3Body, "outerWidth"), 1);

	// Vertical dimensions

	const bl2Body = bl2.locator("xpath=.."); // the outer layout's north region's body
	await expect(measure(bl2Body, "outerHeight")).toBe(Math.trunc(bl1h / 2));
	const outerLayoutHeight = await prop(bl1, "offsetHeight");
	await expect
		.poll(async () => Math.abs((await filled(bl1, "height")) - outerLayoutHeight), {
			message: "the outer layout's center should take the rest of its height",
		})
		.toBeLessThanOrEqual(1);
});
