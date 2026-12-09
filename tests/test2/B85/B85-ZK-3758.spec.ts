import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3758Test.scala.
test("B85-ZK-3758", async ({ page }) => {
	await runZTL();
	const headBtn = page.locator("zk=.z-column .z-column-button").first(); // "Author"'s menu button
	const author = page.locator("zk=.z-column").first();
	const items = page.locator("zk=.z-menuitem.z-menuitem-checkable");

	await author.hover();
	await headBtn.click();
	await items.nth(1).click(); // "Title"

	await author.hover();
	await headBtn.click();
	await items.nth(3).click(); // "Hardcover"

	const title = page.locator("zk=.z-column:contains(Title)");
	const hardcover = page.locator("zk=.z-column:contains(Hardcover)");
	await expect(prop(title, "offsetWidth"), "the Title column should be hidden").toBe(0);
	await expect(prop(hardcover, "offsetWidth"), "the Hardcover column should be hidden").toBe(0);
	const rows = page.locator("zk=.z-row");
	const contentHeight = async (row: Locator, cell: number) =>
		(await row.locator(":scope > td").nth(cell).locator(":scope > *").first().boundingBox())?.height ?? 0;
	for (let i = 0; i < 3; i++) {
		const row = rows.nth(i);
		const shownHeight = Math.max(await contentHeight(row, 0), await contentHeight(row, 2));
		await expect
			.poll(async () => Math.max(await contentHeight(row, 1), await contentHeight(row, 3)), {
				message: `the hidden cells should not make row ${i + 1} taller`,
			})
			.toBeLessThanOrEqual(shownHeight);
	}
});
