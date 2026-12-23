import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1822564Test.scala.
test("B30-1822564", async ({ page }) => {
	await runZTL(
		`<zk>
			Column should can resize by drag when start with no row.
			It still doesn't work even add row after creation.
			<zscript>
				void addRow1(){
					Row row = new Row();
					row.setParent(rows);
					new Label("Label x").setParent(row);
					new Textbox().setParent(row);
					new Datebox().setParent(row);
				};

			</zscript>
			<vbox>
				<div width="500px">
					<button id="btn1" label="add row(end)" onClick="addRow1()"/>
					<button id="btn2" label="setColumnWidth1" onClick='col1.setWidth("20px")'/>
					<button id="btn3" label="setColumnWidth2" onClick='col1.setWidth("100px")'/>
					<button id="btn4" label="setColumnWidth3" onClick='col1.setWidth("200px")'/>
				</div>
				<grid id="g1" width="400px" sizedByContent="false">
					<columns id="cols" sizable="true">
						<column label="Type 50px" id="col1"  align="center" width="50px" style="position:relative;"/>
						<column label="Content" id="col2" align="right"  style="position:relative;"/>
						<column label="AA-BB" id="col3"  style="position:relative;"/>
					</columns>
					<rows id="rows">
					</rows>
				</grid>
			</vbox>
		</zk>`,
	);
	const btn1 = page.locator("zk=$btn1");
	const btn2 = page.locator("zk=$btn2");
	const btn3 = page.locator("zk=$btn3");
	const btn4 = page.locator("zk=$btn4");
	const col1 = page.locator("zk=$col1");
	const cell1 = firstChild(page.locator("zk=@row")).locator("zkn=chdextr"); // the row's first cell
	const sameWidths = () =>
		expect.poll(async () => (await measure(cell1, "outerWidth")) - (await measure(col1, "outerWidth"))).toBe(0);

	let w = await measure(col1, "outerWidth");
	// 3 px inside the column's right edge: at its width a pointer presses the next column; and 1 px below its top:
	// Firefox floors the point, and at y 0 that lands on the grid's border above
	await dragdropTo(col1, { x: w - 3, y: 1 }, { x: w + 7, y: 1 });
	w += 10;
	await expect(measure(col1, "outerWidth")).toBeGreaterThanOrEqual(w);
	await waitResponse(); // for ios's slow response time (waitResponse is not enough)
	await btn1.click();
	await expect(page.locator("zk=@row")).toHaveCount(1); // the click's change has arrived
	await dragdropTo(col1, { x: w - 3, y: 1 }, { x: w + 7, y: 1 });
	w += 10;
	await expect(measure(col1, "outerWidth")).toBeGreaterThanOrEqual(w);
	await waitResponse(); // on iOS, ZK ignores clicks for 500 ms after a drag
	// the following is the rough test, because the grid is sized by content.
	await btn2.click();
	await expect(measure(col1, "outerWidth")).toBeLessThan(w); // the click's change has arrived
	await expect(measure(col1, "outerWidth")).toBeGreaterThanOrEqual(20);
	await sameWidths();
	await btn3.click();
	await expect(measure(col1, "outerWidth")).toBeGreaterThan(20); // the click's change has arrived
	await expect(measure(col1, "outerWidth")).toBeLessThanOrEqual(100);
	await sameWidths();
	await btn4.click();
	await expect(measure(col1, "outerWidth")).toBeGreaterThan(100); // the click's change has arrived
	await expect(measure(col1, "outerWidth")).toBeLessThanOrEqual(200);
	await sameWidths();
});
