import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3340841Test.scala.
test("B50-3340841", async ({ page }) => {
	await runZTL(
		`<zk>
			The first Listitem/Treeitem should be selected (and the checkmark should be checked).
			<listbox id="listbox" multiple="true" checkmark="true" width="200px"
				sclass="readonly-listbox">
				<listhead>
					<listheader>Population</listheader>
				</listhead>
				<listitem selected="true" disabled="true">
					<listcell>A. Graduate</listcell>
				</listitem>
				<listitem disabled="true">
					<listcell>B. College</listcell>
				</listitem>
			</listbox>
			<tree id="tree" multiple="true" checkmark="true" width="200px">
				<treecols>
					<treecol>Population</treecol>
				</treecols>
				<treechildren>
					<treeitem selected="true" disabled="true">
						<treerow>
							<treecell>A. Graduate</treecell>
						</treerow>
					</treeitem>
					<treeitem disabled="true">
						<treerow>
							<treecell>B. College</treecell>
						</treerow>
					</treeitem>
				</treechildren>
			</tree>
		</zk>`,
	);
	await expect(page.locator("zk=.z-listitem:eq(0)")).toContainClass("z-listitem-selected");
	await expect(page.locator("zk=.z-treerow:eq(0)")).toContainClass("z-treerow-selected");
});
