import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2799258Test.scala.
test("B36-2799258", async ({ page }) => {
	await runZTL();
	const header = page.locator("zk=@listheader:eq(0)");
	const x = await measure(header, "outerWidth");
	// 3 px inside the header's right edge: at its width a pointer presses the next header
	await dragdropTo(header, { x: x - 3, y: 0 }, { x: x + 497, y: 0 });
	const body = page.locator("zk=@listbox").locator("zkn=body"); // its scrolling area
	await expect
		.poll(async () => {
			const bodyHeight = await measure(body, "innerHeight");
			const caveHeight = await measure(body.locator("zk=table"), "outerHeight");
			return bodyHeight >= caveHeight;
		})
		.toBe(true);
});
