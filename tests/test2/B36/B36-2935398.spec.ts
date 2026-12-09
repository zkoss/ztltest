import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2935398Test.scala.
test("B36-2935398", async ({ page }) => {
	await runZTL();
	const tb = page.locator("zk=$tb");
	const b = (await measure(page.locator("zk=$div"), "height")) + (await measure(tb, "height"));
	// Scroll down
	await page.mouse.wheel(0, b);

	// Click button
	const btn = page.locator("zk=$btn");
	await btn.click();

	// Check error visible
	const error = page.locator("zk=.z-errorbox");
	await expect(error).toHaveCount(1);
	await expect(error).toBeVisible();

	// Verify err-box position
	await expectEqualWithin(measure(error, "positionTop"), 0, 2);
	const l = (await measure(tb, "offsetLeft")) + (await measure(tb, "outerWidth"));
	await expectEqualWithin(l, measure(error, "offsetLeft"), 1);
});
