import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_528Test.scala.
test("B50-ZK-528", async ({ page }) => {
	await runZTL();
	const grid = page.locator("zk=@grid");
	const emp = grid.locator("zkn=empty"); // its empty message
	const hiddenCol = grid.locator("zk=col[id*=hdfaker][style*=collapse]");
	const column = grid.locator("zk=.z-column");
	await expect.poll(async () => (await column.count()) - (await hiddenCol.count())).toBe(1);
	await expect
		.poll(async () =>
			(await prop(hiddenCol.first(), "id")).includes(await prop(page.locator("zk=.z-column").first(), "id")),
		)
		.toBe(false);
	await expect(emp).toBeVisible();
	await expect(emp).toHaveText("Empty Message");

	await page.locator("zk=@button:eq(0)").click(); // the Grid's "add row"
	await expect(emp).toBeHidden();

	await page.locator("zk=@button:eq(1)").click(); // the Grid's "clean rows"
	await expect(emp).toBeVisible();

	const addColumn = page.locator("zk=@button:eq(2)"); // the Grid's "add column"
	await addColumn.click();
	await addColumn.click();
	await expect.poll(async () => (await column.count()) - (await hiddenCol.count())).toBe(3);
	await expect(emp).toBeVisible();

	await page.locator("zk=@button:eq(3)").click(); // the Grid's "clean columns"
	await expect.poll(async () => (await column.count()) - (await hiddenCol.count())).toBe(0);
	await expect(emp).toBeVisible();
});
