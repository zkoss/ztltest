import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1919180Test.scala.
test("B30-1919180", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:ol>
				<n:li>Click add row(end)</n:li>
				<n:li>Click setColumnWidth1</n:li>
				<n:li>Click setColumnWidth2</n:li>
				<n:li>Click setColumnWidth3</n:li>
				<n:li>Do 2,3,4 again</n:li>
			</n:ol>
			<zscript><![CDATA[
				void addRow1(){
					Row row = new Row();
					row.setParent(rows);
					new Label("Label x").setParent(row);
					new Textbox().setParent(row);
					new Datebox().setParent(row);
				}
				;
			]]></zscript>
			<vbox>
				<div width="500px">
					<button label="add row(end)" onClick="addRow1()"/>
					<button label="setColumnWidth1" onClick='col1.setWidth("50px")'/>
					<button label="setColumnWidth2" onClick='col1.setWidth("150px")'/>
					<button label="setColumnWidth3" onClick='col1.setWidth("300px")'/>
				</div>
				<grid id="g1" width="400px">
					<columns id="cols" sizable="true">
						<column label="Type 50px" id="col1" align="center" width="50px"/>
						<column label="Content" id="col2" align="right"/>
						<column label="AA-BB" id="col3"/>
					</columns>
					<rows id="rows">
					</rows>
				</grid>
			</vbox>
		</zk>`,
	);
	const g1 = page.locator("zk=$g1");

	const $col1 = page.locator("zk=$col1");
	const $col2 = page.locator("zk=$col2");
	const $col3 = page.locator("zk=$col3");

	await expect(measure($col1, "outerWidth")).toBe(50);

	let halfWidth = Math.trunc(((await measure(g1, "innerWidth")) - 50) / 2);
	await expectEqualWithin(halfWidth, measure($col2, "outerWidth"), 1);
	await expectEqualWithin(halfWidth, measure($col3, "outerWidth"), 1);

	// add row
	await page.locator("zk=@button:eq(0)").click();
	const btn1 = page.locator("zk=@button:eq(1)");
	const btn2 = page.locator("zk=@button:eq(2)");
	const btn3 = page.locator("zk=@button:eq(3)");

	const checkSize = async (btn: Locator, size: number) => {
		await btn.click();
		const cells = page.locator("zk=.z-row:eq(0)").locator(":scope > *"); // the first row's cells
		const $row1 = cells.nth(0);
		const $row2 = cells.nth(1);
		const $row3 = cells.nth(2);
		await expectEqualWithin(size, measure($col1, "outerWidth"), 1);
		await expectEqualWithin(size, measure($row1, "outerWidth"), 1);

		halfWidth = Math.trunc(((await measure(g1, "innerWidth")) - (await measure($col1, "outerWidth"))) / 2);
		await expectEqualWithin(halfWidth, measure($col2, "outerWidth"), 1);
		await expectEqualWithin(halfWidth, measure($row2, "outerWidth"), 1);
		await expectEqualWithin(halfWidth, measure($col3, "outerWidth"), 1);
		await expectEqualWithin(halfWidth, measure($row3, "outerWidth"), 1);
	};

	await checkSize(btn2, 150);
	await checkSize(btn3, 300);
	await checkSize(btn1, 50);
});
