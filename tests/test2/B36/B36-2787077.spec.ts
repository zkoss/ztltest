import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2787077Test.scala.
test("B36-2787077", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[

				ArrayList data = new ArrayList();
				for (int i = 1; i <= 42; i++) {
					data.add("Data " + i);
				}

				ListModel dataModel = new SimpleListModel(data);
			]]></zscript>
			<listbox id="listbox" mold="paging"
				pageSize="10" pagingPosition="top" model="\${dataModel}" activePage="4">
				<listhead>
					<listheader value="Data"/>
				</listhead>
			</listbox>

			<button id="button" label="Click Me, you should not see any error!">
				<attribute name="onClick"><![CDATA[

					ArrayList data = new ArrayList();
					for (int i = 1; i <= 39; i++) {
						data.add("Data " + i);
					}

					ListModel dataModel = new SimpleListModel(data);
					listbox.setModel(dataModel);
				]]></attribute>
			</button>
		</zk>`,
	);
	await page.locator("zk=$button").click();
	await expect(page.locator("zk=.z-listcell:contains(Data 41)")).toHaveCount(0); // the click's change has arrived
	await expect(page.locator("zk=div.z-window-modal")).toHaveCount(0);
});
