import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_373Test.scala.
test("B50-ZK-373", async ({ page }) => {
	await runZTL(
		`<window>
			1. Please scroll to the middle of the list, and then press the button "Refresh !".
			<separator/>
			2. You should see the list reset to the top of the list and display well.
			<button id="btnRefresh" label="Refresh !">
				<attribute name="onClick">
					list.setModel(new org.zkoss.zktest.test2.grid.FakeListModel(200));
					grid.setModel(new org.zkoss.zktest.test2.grid.FakeListModel(200));
				</attribute>
			</button>
			<zscript>
				ListModel strset = new org.zkoss.zktest.test2.grid.FakeListModel(2000);
			</zscript>
			<listbox id="list" width="200px" rows="10" model="&#36;{strset}">
				<listhead>
					<listheader label="Load on Demend" sort="auto"/>
				</listhead>
			</listbox>
			<grid id="grid" width="200px" height="300px" model="&#36;{strset}">
				<columns>
					<column label="Load on Demend" sort="auto"/>
				</columns>
			</grid>
		</window>`,
	);
	const list = page.locator("zk=$list");
	const grid = page.locator("zk=$grid");
	const listBody = list.locator("zkn=body"); // its scrolling area
	const gridBody = grid.locator("zkn=body"); // its scrolling area
	await verScroll(list, 0.5);
	await verScroll(grid, 0.5);
	await waitResponse(); // ZK reports the scroll position 300 ms after a scroll; a redraw before then undoes it
	await page.locator("zk=$btnRefresh").click();
	await expect(measure(listBody, "scrollTop")).toBe(0);
	await expect(measure(gridBody, "scrollTop")).toBe(0);
	await expect(list.locator("zkn=rows").locator(".z-listcell").first()).toContainText("Option 0");
	await expect(gridBody.locator(".z-row").first()).toContainText("0");
});
