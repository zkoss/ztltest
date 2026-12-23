import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z30/Z30_grid_0002Test.scala.
test("Z30-grid-0002", async ({ page }) => {
	await runZTL(
		`<vbox>
			<label id="lab"/>

			<separator/>
			This testcase test the click event in grid column, column1 handle onClick, column2 handle rightClick, column3 handle double click,
			column4 handle click and rightclick and doublelclick
			<separator/>
			it also test the resize of column
			<button label="invalidate" onClick="g.invalidate()"/>
			<button label="alert" onClick='alert("Try")'/>
			<label id="label"/>
			<grid id="g" width="500px">
				<columns id="cs" sizable="true" onColSize='lab.value=new java.util.Date()+"col size change:"+event+",colindex:"+event.getColIndex()'>
					<column label="AA" id="col1" onClick='label.value = "Click on column 1";'/>
					<column label="BB" id="col2" onRightClick='label.value = "onRightClick on column 2";'/>
					<column label="CC" id="col3" onDoubleClick='label.value = "onDoubleClick on column 3";'/>
					<column label="DD" id="col4" onClick='label.value = "Click on column 4"' onRightClick='label.value = "onRightClick on column 4";' onDoubleClick='label.value = "onDoubleClick on column 4";'/>
					<column label="EE" id="col5" />
				</columns>
				<rows>
					<row>
						<label value="AA01" />
						<label value="BB01" />
						<label value="CC01" />
						<label value="DD01" />
						<label value="EE01" />
					</row>
					<row>
						<label value="AA02" />
						<label value="BB02" />
						<label value="CC02" />
						<label value="DD02" />
						<label value="EE02" />
					</row>
				</rows>
			</grid>
		</vbox>`,
	);
	const label = page.locator("zk=$label");
	const col4 = page.locator("zk=$col4");
	await page.locator("zk=$col1").click();
	await expect(label).toHaveText("Click on column 1");
	await page.locator("zk=$col2").click({ button: "right" });
	await expect(label).toHaveText("onRightClick on column 2");
	await page.locator("zk=$col3").dblclick();
	await expect(label).toHaveText("onDoubleClick on column 3");
	await col4.click();
	await expect(label).toHaveText("Click on column 4");
	await col4.click({ button: "right" });
	await expect(label).toHaveText("onRightClick on column 4");
	await col4.dblclick();
	await expect(label).toHaveText("onDoubleClick on column 4");
});
