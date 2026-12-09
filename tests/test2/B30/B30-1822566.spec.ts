import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1822566Test.scala.
test("B30-1822566", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript>
				void addRow1(){
					Row row = new Row();
					row.setParent(rows);
					new Label("Label x").setParent(row);
					new Textbox().setParent(row);
					new Datebox().setParent(row);
				};

			</zscript>
			1. Click set button to set Cloumn Width
			<separator/>
			If Column set Width doesn't work correctly  try click <button label="fixedLayout=&quot;true&quot;" onClick="g1.fixedLayout=true"/> then run 1 again
			<separator/>


			<vbox>
				<hbox width="500px">
					<button id="btn1" label="setColumnWidth1" onClick='col1.setWidth("20px")'/>
					<button id="btn2" label="setColumnWidth2" onClick='col1.setWidth("100px")'/>
					<button id="btn3" label="setColumnWidth3" onClick='col1.setWidth("200px")'/>
				</hbox>
				<grid id="g1" width="400px" height="100px">
					<columns id="cols">
						<column label="Type 50px" id="col1"  align="center" width="50px"/>
						<column label="Content" id="col2" align="right"/>
						<column label="AA-BB" id="col3"/>
					</columns>
					<rows id="rows">
						<row><textbox/><textbox/><textbox/>
						</row>
					</rows>
				</grid>
			</vbox>
		</zk>`,
	);
	const btn1 = page.locator("zk=$btn1");
	const btn2 = page.locator("zk=$btn2");
	const btn3 = page.locator("zk=$btn3");
	const jcol1 = page.locator("zk=$col1");
	const jrow1 = page.locator("zk=.z-row-inner:eq(0)"); // the row's cell under col1
	// growing
	await btn1.click();
	await expect(measure(jcol1, "outerWidth")).toBe(20);
	await expect(measure(jrow1, "outerWidth")).toBe(20);
	await btn2.click();
	await expect(measure(jcol1, "outerWidth")).toBe(100);
	await expect(measure(jrow1, "outerWidth")).toBe(100);
	await btn3.click();
	await expect(measure(jcol1, "outerWidth")).toBe(200);
	await expect(measure(jrow1, "outerWidth")).toBe(200);
	// shrinking
	await btn2.click();
	await expect(measure(jcol1, "outerWidth")).toBe(100);
	await expect(measure(jrow1, "outerWidth")).toBe(100);
	await btn1.click();
	await expect(measure(jcol1, "outerWidth")).toBe(20);
	await expect(measure(jrow1, "outerWidth")).toBe(20);
});
