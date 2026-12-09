import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1920706Test.scala.
test("B30-1920706", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>[Set width of grid column doesn't work correctly (Opera only)]</n:p>
			<zscript><![CDATA[
				void addRow1(){
					Row row = new Row();
					row.setParent(rows);
					new Label("Label x").setParent(row);
					new Textbox().setParent(row);
					new Datebox().setParent(row);
				};
			]]></zscript>
			Column set Width doesn't work correctly
			<vbox>
				<div width="500px">
					<button label="setColumnWidth1" onClick='col1.setWidth("20px")'/>
					<button label="setColumnWidth2" onClick='col1.setWidth("100px")'/>
					<button label="setColumnWidth3" onClick='col1.setWidth("200px")'/>
				</div>
				<grid id="g1" width="400px">
					<columns id="cols">
						<column label="Type 50px" id="col1" align="center" width="50px"/>
						<column label="Content" id="col2" align="right"/>
						<column label="AA-BB" id="col3"/>
					</columns>
					<rows id="rows">
						<row>
							<textbox/><textbox/><textbox/>
						</row>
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

	const btn1 = page.locator("zk=@button:eq(0)");
	const btn2 = page.locator("zk=@button:eq(1)");
	const btn3 = page.locator("zk=@button:eq(2)");

	const checkSize = async (btn: Locator, size: number) => {
		await btn.click();
		await expectEqualWithin(size, measure($col1, "outerWidth"), 1);
		halfWidth = Math.trunc(((await measure(g1, "innerWidth")) - (await measure($col1, "outerWidth"))) / 2);
		await expectEqualWithin(halfWidth, measure($col2, "outerWidth"), 1);
		await expectEqualWithin(halfWidth, measure($col3, "outerWidth"), 1);
	};

	await checkSize(btn1, 20);
	await checkSize(btn2, 100);
	await checkSize(btn3, 200);
});
