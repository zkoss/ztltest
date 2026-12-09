import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_435Test.scala.
test("B50-ZK-435", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>For both Listbox and Grid, the onAfterRender should be fired only once. (Only see one label on the top of each Listbox/Grid.)</div>
			<zscript><![CDATA[
				String[] ar = new String[20];
				for (int i = 0; i < ar.length; i++)
					ar[i] = "item " + (i + 1);
				ListModelList list = new ListModelList(Arrays.asList(ar));
				class MyListitemRenderer implements ListitemRenderer {
					public void render(Listitem item, Object data, int index) throws Exception {
						item.setValue(data);
						item.setLabel(data.toString());
					}
				}
				class MyRowRenderer implements RowRenderer {
					public void render(Row row, Object data, int index) throws Exception {
						row.setValue(data);
						row.appendChild(new Label(data.toString()));
					}
				}
				MyListitemRenderer iren = new MyListitemRenderer();
				MyRowRenderer rren = new MyRowRenderer();
			]]></zscript>
			Listbox: <div id="div" />
			<listbox model="\${list}" mold="paging" pageSize="5" itemRenderer="\${iren}"
				onAfterRender='div.appendChild(new Label("onAfterRender "));' />
			Grid: <div id="div2" />
			<grid model="\${list}" mold="paging" pageSize="5" rowRenderer="\${rren}"
				onAfterRender='div2.appendChild(new Label("onAfterRender "));' />
		</zk>`,
	);
	await expect(prop(page.locator("zk=$div"), "childNodes.length")).toBe(1);
	await expect(prop(page.locator("zk=$div2"), "childNodes.length")).toBe(1);
});
