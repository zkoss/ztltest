import { expect, test } from "@ztl";
// defined by the page's script
declare const recordWidths: () => void, monthStrArr: string[];
declare const pos0: Record<string, number>, pos1: Record<string, number>;

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3722Test.scala.
test("B85-ZK-3722", async ({ page }) => {
	await runZTL();
	await page.evaluate(() => recordWidths());
	const checkWidth = async (i: number) => {
		await expect(
			prop(page.locator("zk=.z-row-inner").nth(i), "offsetWidth"),
			"a cell under a hidden column should take no width",
		).toBe(0);
	};
	// first row
	for (let i = 0; i <= 6; i++) { // cellSize - 1
		const cell = page.locator("zk=.z-cell").nth(i);
		const num = parseInt((await cell.locator("span").textContent())!);
		const left = await page.evaluate((num) => pos0[monthStrArr[num - 1]], num);
		await expectEqualWithin(measure(cell, "offsetLeft"), left, 1);
	}

	// grid1
	for (let i = 0; i <= 43; i++) { // rowinnerSize - 1
		const rowInners = page.locator("zk=.z-grid:eq(0) .z-row-inner");
		const num = parseInt((await rowInners.nth(i).locator("span").textContent())!);
		const left = await page.evaluate((num) => pos0[monthStrArr[num - 1]], num);
		await expectEqualWithin(measure(rowInners.nth(i), "offsetLeft"), left, 1);
		if (num == 4 || num == 5) {
			await checkWidth(i);
		}
	}

	// grid2
	for (let i = 1; i <= 6; i++) {
		const rowInners = page.locator("zk=.z-grid:eq(1) .z-row td");
		const num = parseInt((await rowInners.nth(i).locator("span").textContent())!);
		const left = await page.evaluate((num) => pos1[monthStrArr[num - 1]], num);
		await expectEqualWithin(measure(rowInners.nth(i), "offsetLeft"), left, 1);
	}

	// the column's sizing <col> in the header, which no user sees
	const hdfaker = (selector: string) => page.locator(`zk=${selector}`).locator("zkn=hdfaker");
	await expect(hdfaker(".z-column:contains(Apr):eq(0)")).toHaveCSS("visibility", "collapse");
	await expect(hdfaker(".z-column:contains(May):eq(0)")).toHaveCSS("visibility", "collapse");
	await expect(hdfaker(".z-column:contains(Apr):eq(1)")).toHaveCSS("visibility", "collapse");
	await expect(hdfaker(".z-column:contains(May):eq(1)")).toHaveCSS("visibility", "collapse");
});
