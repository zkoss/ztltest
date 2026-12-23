import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2509Test.scala.
test("B70-ZK-2509", async ({ page }) => {
	await runZTL(
		`<zk>
			<custom-attributes org.zkoss.zul.nativebar="true"/>
			<label multiline="true">
    1. scroll to right most.
    2. scroll back to left.
    3. you should not see the column with tiny width 
    </label>
			<zscript><![CDATA[
				Object[] columns = new Object[50];
			]]></zscript>
			<grid width="500px">
				<frozen columns="1" />
				<columns>
					<column label="2200" align="center" hflex="min" forEach="\${columns}" />
				</columns>
				<rows>
					<row forEach="1,2,3,4,5,6">
						<label value="5" forEach="\${columns}" />
					</row>
				</rows>
			</grid>
		</zk>`,
	);
	const grid = page.locator("zk=.z-grid");
	const body = grid.locator("zkn=body"); // its scrolling area
	const column = page.locator("zk=.z-column").nth(2); // the third column
	const cwidth = await measure(column, "width");
	await nativeFrozenScroll(grid, 2860);
	await waitResponse(); // ZK's handling of the body's scroll would undo a scroll back made before it
	await nativeFrozenScroll(grid, -2860);
	await expect(body).toHaveJSProperty("scrollLeft", 0); // the scroll has finished
	await expect(measure(column, "width")).toBe(cwidth);
});
