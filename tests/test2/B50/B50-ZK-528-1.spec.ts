import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_528_1Test.scala.
test("B50-ZK-528-1", async ({ page }) => {
	await runZTL(`<include src="/test2/B50-ZK-528.zul"/>`);
	const emp = page.locator("zk=.z-listbox").locator("zkn=empty"); // its empty message
	const hiddenCol = page.locator("zk=@listbox").locator("zk=col[id*=hdfaker][style*=collapse]");
	const column = page.locator("zk=@listbox").locator("zk=.z-listheader");
	await expect.poll(async () => (await column.count()) - (await hiddenCol.count())).toBe(1);
	await expect
		.poll(async () =>
			(await prop(hiddenCol.first(), "id")).includes(await prop(page.locator("zk=.z-listheader").first(), "id")),
		)
		.toBe(false);
	await expect(emp).toBeVisible();
	await expect(emp).toHaveText("Empty Message");

	await page.locator("zk=@div:last @button:eq(0)").click(); // the Listbox's "add row"
	await expect(emp).toBeHidden();

	await page.locator("zk=@div:last @button:eq(1)").click(); // the Listbox's "clean rows"
	await expect(emp).toBeVisible();

	const addColumn = page.locator("zk=@div:last @button:eq(2)"); // the Listbox's "add column"
	await addColumn.click();
	await addColumn.click();
	await expect.poll(async () => (await column.count()) - (await hiddenCol.count())).toBe(3);
	await expect(emp).toBeVisible();

	await page.locator("zk=@div:last @button:eq(3)").click(); // the Listbox's "clean columns"
	await expect.poll(async () => (await column.count()) - (await hiddenCol.count())).toBe(0);
	await expect(emp).toBeVisible();
});
