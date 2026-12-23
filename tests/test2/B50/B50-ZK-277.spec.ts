import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_277Test.scala.
test("B50-ZK-277", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click "Change to Renderer 1", and you shall see "option 1", "option 2", and so on in the Listbox.</li>
					<li>Click "Change to Renderer 2", and you shall see "plan 1", "plan 2", and so on in the Listbox.</li>
				</ol>
			]]></html>
			<zscript><![CDATA[
				String[] data = new String[30];
				for (int j = 0; j < data.length; ++j)
					data[j] = "" + j;
				ListModel strset = new SimpleListModel(data);
				ListitemRenderer renderl1 = new ListitemRenderer() {
					public void render(Listitem item, Object data, int index) {
						item.setLabel("option " + data);
					}
				};
				ListitemRenderer renderl2 = new ListitemRenderer() {
					public void render(Listitem item, Object data, int index) {
						item.setLabel("plan " + data);
					}
				};
			]]></zscript>
			<listbox id="list" width="200px" rows="10" model="\${strset}">
				<listhead>
					<listheader label="Load on Demend" sort="auto" />
				</listhead>
			</listbox>
			<button id="btn1" label="Change to Renderer 1" onClick="list.setItemRenderer(renderl1);" />
			<button id="btn2" label="Change to Renderer 2" onClick="list.setItemRenderer(renderl2);" />
		</zk>`,
	);
	const cells = page.locator("zk=$list").locator("zkn=rows").locator("zk=.z-listcell"); // its items' cells
	await page.locator("zk=$btn1").click({ position: { x: 5, y: 5 } });
	for (let i = 0; i < 10; i++) {
		await expect(cells.nth(i)).toHaveText("option " + i);
	}
	await page.locator("zk=$btn2").click({ position: { x: 5, y: 5 } });
	for (let i = 0; i < 10; i++) {
		await expect(cells.nth(i)).toHaveText("plan " + i);
	}
});
