import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_2772_3Test.scala.
test("B80-ZK-2772-3", async ({ page, platform }) => {
	await runZTL();
	const grid = page.locator("zk=@grid");
	const scrollX = page.locator("zk=.z-frozen").locator("zkn=scrollX"); // the frozen columns' scrollbar
	const columns = page.locator("zk=.z-column");
	const row3 = page.locator("zk=@row").nth(2); // the third row
	const recordColsWidth = async () => {
		const widths: number[] = [];
		for (let i = 0; i < (await columns.count()); i++) widths.push(await measure(columns.nth(i), "outerWidth"));
		return widths;
	};

	let colsWidth = await recordColsWidth();
	// sort column 6
	await columns.nth(5).click({ position: { x: 2, y: 2 } });
	await expect(row3).toContainText("Name 10"); // the sort has arrived
	// check the new column width
	for (let i = 0; i <= 9; i++) {
		await expectEqualWithin(colsWidth[i], measure(columns.nth(i), "outerWidth"), 1);
	}
	// scroll to right
	await nativeFrozenScroll(grid, await prop(scrollX, "scrollWidth"));
	// sort the last column
	await columns.last().click({ position: { x: 2, y: 2 } });
	await waitResponse(); // the checks below must see the reply
	// check the new column width remains the same
	// skip index 5~8
	for (let i = 0; i <= 9; i++) {
		if (i < 5 || i > 8) {
			await expectEqualWithin(colsWidth[i], measure(columns.nth(i), "outerWidth"), 1);
		}
	}
	// scroll to left, mobile has different scroll value
	const w =
		platform === "desktop"
			? 0
			: (await measure(columns.nth(5), "width")) + (await measure(columns.nth(6), "width"));
	await nativeFrozenScroll(grid, w);
	// resize column 7
	const column7 = columns.nth(6);
	await expect(column7).toBeVisible(); // the scroll has finished
	const width0 = await measure(column7, "outerWidth");
	const height = await measure(column7, "outerHeight");
	// 3 px inside its right edge: the column's resize area
	await dragdropTo(column7, { x: width0 - 3, y: height / 2 }, { x: width0 - 3 + 100, y: height / 2 });
	// save column width
	colsWidth = await recordColsWidth();
	// mobile screen width is too small, need to scroll to the specific coordinate
	if (platform !== "desktop")
		await nativeFrozenScroll(
			grid,
			(await measure(columns.nth(5), "width")) + (await measure(columns.nth(6), "width")) / 2,
		);
	// sort column 7
	await column7.click({ position: { x: 2, y: 2 } });
	await waitResponse(); // the checks below must see the reply
	// check width should be the same
	for (let i = 0; i <= 9; i++) {
		await expectEqualWithin(colsWidth[i], measure(columns.nth(i), "outerWidth"), 1);
	}
});
