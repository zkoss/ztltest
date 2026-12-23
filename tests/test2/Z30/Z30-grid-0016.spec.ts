import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z30/Z30_grid_0016Test.scala.
test("Z30-grid-0016", async ({ page }) => {
	await runZTL(
		`<window>
			<vbox>
				Empty grid:
				<grid id="gd" mold="paging"/>
				<hbox>
					<button id="btnAddRows" label="1. Click me to add rows only once" onClick="new Rows().setParent(gd)"/>
					<button id="btnAddRow" label="2. Click me to add row" onClick="addgd(1)"/>
					<zscript><![CDATA[
						void addgd(int cnt) {
							for (int j = 0; ++j <= cnt;) {
								Row r = new Row();
								String prefix = "Item " + (gd.getRows().getChildren().size() + 1);
								new Label(prefix + "-L").setParent(r);
								new Label(prefix + "-C").setParent(r);
								new Label(prefix + "-R").setParent(r);
								r.setParent(gd.getRows());
							}
						}
						]]>
					</zscript>
				</hbox>
			</vbox>
		</window>`,
	);
	const rows = page.locator("zk=@rows");
	const row = page.locator("zk=@row");

	const clickThenValidate = async (selector: string, validator: () => Promise<void>) => {
		await page.locator(`zk=${selector}`).click();
		await validator();
	};

	const verifyRowContent = async (texts: string[], rowCnt: number) => {
		for (let index = 0; index < rowCnt; index++) {
			await expect(row.nth(index).locator("zk=.z-label").first()).toHaveText(texts[index]);
		}
	};

	await expect(rows).toHaveCount(0);
	await expect(row).toHaveCount(0);

	await clickThenValidate("$btnAddRows", async () => {
		await expect(rows).toHaveCount(1);
		await expect(row).toHaveCount(0);
	});

	const list: string[] = [];
	for (let i = 1; i < 21; i++) {
		list.push("Item " + i + "-L");

		await clickThenValidate("$btnAddRow", async () => {
			await expect(row).toHaveCount(i); // the click's change has arrived
			await expect(rows).toHaveCount(1);
			await expect(row).toHaveCount(i);
			await verifyRowContent(list, i);
		});
	}

	await clickThenValidate("$btnAddRow", async () => {
		await expect(page.locator("zk=@paging")).toBeVisible(); // the click's change has arrived
		await expect(rows).toHaveCount(1);
		await expect(row).toHaveCount(20); // paging
		await verifyRowContent(list, 20);
	});

	await clickThenValidate("$btnAddRow", async () => {
		await waitResponse(); // the checks below must see the reply
		await expect(rows).toHaveCount(1);
		await expect(row).toHaveCount(20); // paging
		await verifyRowContent(list, 20);
	});
	await clickThenValidate(".z-paging-next", async () => {
		await expect(row).toHaveCount(2); // the click's change has arrived
		await expect(rows).toHaveCount(1);
		await expect(row).toHaveCount(2); // paging
		await verifyRowContent(["Item 21-L", "Item 22-L"], 2);
	});
});
