import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_355Test.scala.
test("B50-ZK-355", async ({ page }) => {
	await runZTL(
		`<zk>
			1. Please scroll the scrollbar to the middle of the list, and click the "click me" button.
			<separator/>
			2. You should see the scrollbar is placed at the same area.
			<separator/>
			3. you may set custom-attributes org.zkoss.zul.listbox.rod="false" as need

			<zscript>
				ListModel strset = new org.zkoss.zktest.test2.grid.FakeListModel(3000);
			</zscript>

			<listbox id="list" width="200px" rows="10" model="&#36;{strset}">
				<listhead>
					<listheader label="Load on Demend" sort="auto"/>
				</listhead>
			</listbox>
			<button id="btn1" label="click me" onClick="list.invalidate()"/>
		</zk>`,
	);
	const list = page.locator("zk=$list");
	const body = list.locator("zkn=body"); // its scrolling area
	await verScroll(list, 0.5);
	// wait for rod
	await waitResponse(); // ZK reports the scroll position 300 ms after a scroll; a redraw before then undoes it
	const scOne = await measure(body, "scrollTop");
	await page.locator("zk=$btn1").click();
	await waitResponse(); // the check below must see the reply
	await expect(measure(body, "scrollTop")).toBe(scOne);
});
