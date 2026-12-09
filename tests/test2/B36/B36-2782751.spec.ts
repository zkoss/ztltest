import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2782751Test.scala.
test("B36-2782751", async ({ page }) => {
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

			<button id="button" label="Click Me, you should see the item stay at Data 41">
				<attribute name="onClick"><![CDATA[

					ArrayList data = new ArrayList();
					for (int i = 1; i <= 41; i++) {
						data.add("Data " + i);
					}

					ListModel dataModel = new SimpleListModel(data);
					listbox.setModel(dataModel);
				]]></attribute>
			</button>
		</zk>`,
	);
	await page.locator("zk=$button").click();
	await expect(page.locator("zk=.z-listcell")).toHaveCount(1);
	await expect(page.locator("zk=.z-listcell")).toHaveText("Data 41");
});
