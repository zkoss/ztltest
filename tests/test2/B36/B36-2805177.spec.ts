import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2805177Test.scala.
test("B36-2805177", async ({ page }) => {
	await runZTL(
		`<zk>
			<div><label style='font-size:20px;' value="You should see the two headers only, no body's height are displayed (IE only)"/> </div>

			<listbox>
				<listhead>
					<listheader label='column 1'/>
					<listheader label='column 2'/>
					<listheader label='column 3'/>
					<listheader label='column 4'/>
					<listheader label='column 5'/>
				</listhead>
			</listbox>

			<separator/>

			<grid>
				<columns>
					<column label='column 1'/>
					<column label='column 2'/>
					<column label='column 3'/>
					<column label='column 4'/>
					<column label='column 5'/>
				</columns>
				<rows>
				</rows>
			</grid>
		</zk>`,
	);
	const listboxBody = page.locator("zk=div.z-listbox-body"); // the Listbox's rows area
	const gridBody = page.locator("zk=div.z-grid-body"); // the Grid's rows area
	await expectEqualWithin(0, measure(listboxBody, "outerHeight"), 1);
	await expectEqualWithin(0, measure(gridBody, "outerHeight"), 1);
});
