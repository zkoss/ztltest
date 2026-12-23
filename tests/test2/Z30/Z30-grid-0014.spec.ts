import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z30/Z30_grid_0014Test.scala.
test("Z30-grid-0014", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>
		<window>
			<grid id="grid" width="300px" mold="paging" pageSize="5">
				<columns>

					<column label="Head 1"/>
					<column label="Head 2" align="center"/>
					<column label="Head 3" align="right"/>
				</columns>
				<rows>
				</rows>
			</grid>
			<button id="btnAdd" label="add 5 children" onClick="add(5)"/>
			<button id="btnChangeFirst" label="Change the first label" onClick="changeLabel(0)"/>
			<button id="btnChangeLast" label="Change the last label" onClick="changeLabel(-1)"/>
			<button id="btnInvalide" label="redraw" onClick="grid.invalidate()"/>
			<button id="btnPaging" label="set page size to 10" onClick="grid.paginal.pageSize = 10"/>
			<zscript><![CDATA[
				void add(int cnt) {
					for (int j = 0; ++j <= cnt;) {
						Row r = new Row();
						String prefix = "Item " + (grid.getRows().getChildren().size() + 1);
						new Label(prefix + "-L").setParent(r);
						new Label(prefix + "-C").setParent(r);
						new Label(prefix + "-R").setParent(r);
						r.setParent(grid.getRows());
					}
				}
				void changeLabel(int j) {
					int sz = grid.getRows().getChildren().size();
					if (j < 0) j = sz - 1;
					if (j < 0 || j >= sz) {
						alert("No label to change");
					} else {
						Row r = grid.getRows().getChildren().get(j);
						r.getChildren().get(0).setValue("Updated "+j);
					}
				}
			]]></zscript>
		</window>`,
	);
	const rows = page.locator("zk=@row");
	const paging = page.locator("zk=@paging");
	const firstLabel = rows.first().locator("zk=.z-label").first(); // the first row's first label

	const clickThenValidate = async (selector: string, validator: () => Promise<void>) => {
		await page.locator(`zk=${selector}`).click();
		await validator();
	};

	const verifyRowContent = async (texts: string[]) => {
		for (const [i, text] of texts.entries()) {
			await expect(rows.nth(i).locator("zk=.z-label").first()).toHaveText(text);
		}
	};

	const invalidateTest = async (texts: string[]) => {
		await page.locator("zk=$btnInvalide").click();
		await waitResponse(); // the checks below must see the reply
		await verifyRowContent(texts);
	};

	await expect(rows).toHaveCount(0);
	await expect(paging).toBeHidden();

	await clickThenValidate("$btnAdd", async () => {
		await expect(rows).toHaveCount(5);
		await verifyRowContent(["Item 1-L", "Item 2-L", "Item 3-L", "Item 4-L", "Item 5-L"]);
	});

	await clickThenValidate("$btnChangeFirst", async () => {
		await expect(page.locator("zk=.z-row-content:first .z-label")).toHaveText("Updated 0");
	});

	await clickThenValidate("$btnAdd", async () => {
		await expect(paging).toBeVisible();
		await expect(rows).toHaveCount(5);
		await verifyRowContent(["Updated 0", "Item 2-L", "Item 3-L", "Item 4-L", "Item 5-L"]);
	});

	await clickThenValidate("$btnChangeLast", async () => {
		await waitResponse(); // the checks below must see the reply
		await verifyRowContent(["Updated 0", "Item 2-L", "Item 3-L", "Item 4-L", "Item 5-L"]);
		await invalidateTest(["Updated 0", "Item 2-L", "Item 3-L", "Item 4-L", "Item 5-L"]);
	});

	await clickThenValidate(".z-paging-next", async () => {
		await expect(firstLabel).toHaveText("Item 6-L"); // the click's change has arrived
		await expect(rows).toHaveCount(5);
		await verifyRowContent(["Item 6-L", "Item 7-L", "Item 8-L", "Item 9-L", "Updated 9"]);
		await invalidateTest(["Item 6-L", "Item 7-L", "Item 8-L", "Item 9-L", "Updated 9"]);
	});

	await clickThenValidate(".z-paging-previous", async () => {
		await expect(firstLabel).toHaveText("Updated 0"); // the click's change has arrived
		await expect(rows).toHaveCount(5);
		await verifyRowContent(["Updated 0", "Item 2-L", "Item 3-L", "Item 4-L", "Item 5-L"]);
		await invalidateTest(["Updated 0", "Item 2-L", "Item 3-L", "Item 4-L", "Item 5-L"]);
	});
});
