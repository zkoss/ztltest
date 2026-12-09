import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1813518Test.scala.
test("B30-1813518", async ({ page }) => {
	await page.goto("test2/B30-1813518.zhtml");
	const customCell = page.locator("zk=@rows:eq(0) td").first(); // the first cell of the upper grid, of custom rows
	const defaultCells = page.locator("zk=@rows:eq(1) td"); // the cells of the lower grid, of default rows
	await expect(prop(customCell, "style.border")).toBe("1px solid blue");
	await expect(customCell).toHaveCSS("color", "rgb(51, 51, 51)");
	await expect(customCell).toHaveCSS("background-color", "rgb(227, 235, 246)");
	// the second cell of the lower grid's first row
	await expect(prop(defaultCells.nth(1), "style.border")).toBe("");
	await expect(
		prop(defaultCells.first(), "style.color"),
		"the default row should not take the custom row's colour",
	).toBe("");
	await expect(
		prop(defaultCells.first(), "style.backgroundColor"),
		"the default row should not take the custom row's background",
	).toBe("");
});
