import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2281Test.scala.
ignoreBrowsers("ios,android");
test("B70-ZK-2281", async ({ page }) => {
	await runZTL();
	const grid = page.locator("zk=@grid");
	const indicator = page.locator("zk=.z-scrollbar-indicator"); // the handle of its scrollbar
	// the grid draws its scrollbar on a timer after the page loads; _mouseEnter() shows only a drawn one
	await expect(indicator).toBeAttached();
	await evaluateWidget(grid, (w) => w._scrollbar._mouseEnter());
	await dragdropTo(indicator, { x: 100, y: 2 }, { x: await measure(indicator, "width"), y: 2 });
	await page.locator("zk=.z-paging-next").click();
	await expect(page.locator("zk=@row:contains(row 5)")).toBeVisible(); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
