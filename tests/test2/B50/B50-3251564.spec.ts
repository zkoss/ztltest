import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3251564Test.scala.
test("B50-3251564", async ({ page }) => {
	await runZTL();
	const textbox = page.locator("zk=@textbox");
	const errorbox = page.locator("zk=.z-errorbox");
	const x = await measure(textbox, "offsetLeft");
	await textbox.pressSequentially("");
	await blurField(textbox);
	await textbox.press("Tab");
	await expect(errorbox).toHaveCount(1);
	await expect(errorbox).toBeVisible(); // the error box has opened
	const y1 = await measure(errorbox, "outerWidth");
	await expect
		.poll(async () => {
			const y = await measure(errorbox, "positionLeft");
			return x > y;
		})
		.toBe(true);
	await expectEqualWithin(x - y1, measure(errorbox, "positionLeft"), 1);
});
