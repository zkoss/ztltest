import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2075776Test.scala.
test("B35-2075776", async ({ page }) => {
	await runZTL(
		`<window title="Column's Menu Demo" border="normal" width="500px">
			1. Please click the "remove column1" or "remove column2" button.
			<separator/>
			2. Mouse-over the header of the grid. And then click on the menu icon of the header.
			<separator/>
			3. You should see the menu popup, that is correct.
			<grid id="gd">
				<columns sizable="true" menupopup="auto" id="cols">
					<column id="col" label="Type" sortAscending="&#36;{asc}" sortDescending="&#36;{dsc}"/>
					<column id="col1" label="Type1" sortAscending="&#36;{asc}" sortDescending="&#36;{dsc}"/>
					<column id="col2" label="Content"/>
				</columns>
				<rows id="rs">
					<row id="r1">
						<label value="File:" id="lb1"/>
						<label value="File1:"/>
						<textbox width="98%" id="tb1"/>
					</row>
					<row id="r2">
						<label value="File:" id="lb2"/>
						<label value="File1:"/>
						<textbox width="98%" id="tb2"/>
					</row>
					<row id="r3">
						<label value="Files:" id="lb3"/>
						<label value="File1s:"/>
						<textbox width="98%" id="tb3"/>
					</row>
				</rows>
			</grid>
			<button label="remove column1">
				<attribute name="onClick">
					cols.removeChild(col);
					r1.removeChild(lb1);
					r2.removeChild(lb2);
					r3.removeChild(lb3);
				</attribute>
			</button>
			<button label="remove column2">
				<attribute name="onClick">
					cols.removeChild(col1);
					r1.removeChild(tb1);
					r2.removeChild(tb2);
					r3.removeChild(tb3);
				</attribute>
			</button>
		</window>`,
	);
	const col1 = page.locator("zk=$col1");
	const btn = col1.locator("zkn=btn"); // its menu button

	// Click on a remove button (The first one)
	await page.locator("zk=@button").first().click();
	await expect(page.locator("zk=$col")).toHaveCount(0); // the click's change has arrived

	// Mouse over the column to see the menu popup
	await col1.hover();
	await btn.hover();

	// Click on the column menu
	await btn.click();

	// Verify that the menu popup appear
	await expect(page.locator("zk=.z-menupopup").first(), "The menu popup should be visible").toBeAttached();
});
