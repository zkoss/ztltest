import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3352909Test.scala.
test("B50-3352909", async ({ page }) => {
	await runZTL();
	const lb = page.locator("zk=@listbox");
	const grid = page.locator("zk=@grid");
	const lbBody = lb.locator("zkn=body"); // its scrolling area
	const gridBody = grid.locator("zkn=body"); // its scrolling area
	await expect(lb.locator("zkn=bpad")).toBeVisible(); // render on demand has finished setting up its padding
	await verScroll(lb, 50);
	await expect(measure(lbBody, "scrollTop")).toBeGreaterThan(2000);
	await verScroll(grid, 50);
	await waitResponse(); // the check below must see a jump back the scroll would cause
	await expect(measure(gridBody, "scrollTop")).toBeGreaterThan(2000);
});
