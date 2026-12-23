import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2890514Test.scala.
test("B50-2890514", async ({ page }) => {
	await runZTL();
	const row1 = page.locator("zk=$row1");
	const fl = page.locator("zk=$fl");
	const cel = row1.locator("zk=.z-row-content").first(); // the first cell's content
	const inner = row1.locator("zk=.z-row-inner").first(); // the first cell
	await expect
		.poll(
			async () => {
				const width =
					(await measure(inner, "innerWidth")) -
					parseInt(await css(cel, "padding-right")) -
					parseInt(await css(cel, "padding-left"));
				const flOffsetLeft: number = await prop(fl, "offsetLeft");
				const flWd = await measure(fl, "outerWidth");
				return flOffsetLeft > width - flWd;
			},
			{ message: "the offsetLeft of File label should close to the right side of row1" },
		)
		.toBe(true);
});
