import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2264Test.scala.
ignoreBrowsers("ios,android");
test("B70-ZK-2264", async ({ page }) => {
	await runZTL();
	const grid = page.locator("zk=@grid");
	// for fake scrollbar, we need to do some special steps to make it scroll like manually.
	// simulate mouse over that then we can do mouseDown()
	await evaluateWidget(grid, (w) => w._scrollbar._mouseEnter());
	const indicator = page.locator("zk=.z-scrollbar-indicator"); // the handle of its scrollbar
	// move to right side
	await dragdropTo(indicator, { x: 100, y: 2 }, { x: await measure(indicator, "width"), y: 2 });

	await page.locator("zk=.z-paging-next").click();
	await waitResponse(); // the reply redraws the grid, and the next drag needs its new scrollbar

	// move to left side
	await evaluateWidget(grid, (w) => w._scrollbar._mouseEnter());
	await dragdropTo(indicator, { x: 2, y: 2 }, { x: await measure(indicator, "width"), y: 2 });

	await expect(
		measure(page.locator("zk=@column").nth(1), "width"),
		"The width of column eqauls -1 means grid can be scrolled.",
	).toBeLessThan(1);
});
