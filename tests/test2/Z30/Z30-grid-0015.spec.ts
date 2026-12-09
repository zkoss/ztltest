import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z30/Z30_grid_0015Test.scala.
test("Z30-grid-0015", async ({ page }) => {
	await runZTL();
	const clickThenValidate = async (selector: string, validator: () => Promise<void>) => {
		await page.locator(`zk=${selector}`).click();
		await validator();
	};

	const verifyRowContent = async (gridSelector: string, texts: string[]) => {
		const rows = page.locator(`zk=${gridSelector}`).locator("zk=.z-row");
		for (const [index, text] of texts.entries()) {
			await expect(prop(rows.nth(index).locator("zk=.z-label").first(), "innerHTML")).toBe(text);
		}
	};

	await verifyRowContent("$grid1", ["Item 1.1", "Item 2.1", "Item 3.1", "Item 4.1"]);

	await verifyRowContent("$grid2", ["Item A.1", "Item B.1", "Item C.1", "Item D.1"]);
	await clickThenValidate(".z-paging-next", async () => {
		await verifyRowContent("$grid1", ["Item 5.1", "Item 6.1", "Item 7.1"]);

		await verifyRowContent("$grid2", ["Item E.1", "Item F.1"]);
	});

	await clickThenValidate(".z-paging-previous", async () => {
		await verifyRowContent("$grid1", ["Item 1.1", "Item 2.1", "Item 3.1", "Item 4.1"]);

		await verifyRowContent("$grid2", ["Item A.1", "Item B.1", "Item C.1", "Item D.1"]);
	});
});
