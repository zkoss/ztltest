import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1601Test.scala.
test("B60-ZK-1601", async ({ page }) => {
	await runZTL(
		`<zk>
			Click "clear" button, should not see paging navigation bar on Listbox/Grid.
			<zscript><![CDATA[
				org.zkoss.zul.ListModel dataModel = new org.zkoss.zktest.test2.grid.FakeListModel(45);
			]]></zscript>
			<listbox id="listbox" mold="paging" model="\${dataModel}" pageSize="10" activePage="4">
				<listhead>
					<listheader label="Listbox Data" />
				</listhead>
			</listbox>
			<grid id="grid" mold="paging" model="\${dataModel}" pageSize="10" activePage="4">
				<columns>
					<column label="Grid Data" />
				</columns>
			</grid>
			<button label="Clear">
				<attribute name="onClick">
					listbox.setModel(new SimpleListModel(new ArrayList()));
					grid.setModel(new SimpleListModel(new ArrayList()));
				</attribute>
			</button>
		</zk>`,
	);
	await page.locator("zk=.z-button:contains(Clear)").click();
	await expect(
		page.locator("zk=.z-listbox .z-paging"),
		"should not see paging navigation bar on Listbox/Grid.",
	).toHaveCSS("display", "none");
	await expect(
		page.locator("zk=.z-grid .z-paging"),
		"should not see paging navigation bar on Listbox/Grid.",
	).toHaveCSS("display", "none");
});
