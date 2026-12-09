import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2776Test.scala.
test("B70-ZK-2776", async ({ page }) => {
	await runZTL();
	const grid = page.locator("zk=@grid");
	const firstColumn = grid.locator("zk=.z-column").first();
	await firstColumn.hover();
	await firstColumn.locator("zkn=btn").click(); // its menu button
	await page.locator("zk=.z-menupopup-open .z-menupopup-content .z-menuitem-checkable").nth(3).click(); // "Column 4"
	await expect(page.locator("zk=.z-column:contains(Column 4)")).toBeHidden(); // the click's change has arrived
	await frozenScroll(grid, 2860);
	await frozenScroll(grid, -2860);
	await expectEqualWithin(
		measure(page.locator("zk=@grid .z-column:first"), "outerWidth"),
		measure(page.locator("zk=@grid .z-rows .z-row:first .z-cell:first"), "outerWidth"),
		1,
	);
	await expectEqualWithin(
		measure(page.locator("zk=@grid .z-column:eq(1)"), "outerWidth"),
		measure(page.locator("zk=@grid .z-rows .z-row:first .z-cell:eq(1)"), "outerWidth"),
		1,
	);
	await expectEqualWithin(
		measure(page.locator("zk=@grid .z-column:eq(2)"), "outerWidth"),
		measure(page.locator("zk=@grid .z-rows .z-row:first .z-cell:eq(2)"), "outerWidth"),
		1,
	);
	await expectEqualWithin(
		measure(page.locator("zk=@grid .z-column:eq(4)"), "outerWidth"),
		measure(page.locator("zk=@grid .z-rows .z-row:first .z-cell:eq(4)"), "outerWidth"),
		1,
	);
});
