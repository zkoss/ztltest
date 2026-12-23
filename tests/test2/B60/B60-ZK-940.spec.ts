import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_940Test.scala.
test("B60-ZK-940", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				Select Listitem/Treeitem 1. You should NOT see any of other Listitems/Treeitems selected. Otherwise this is a bug.
			</div>
			<div>
				When you hover Listitem/Treeitem 1, the checkmark of other Listitems/Treeitems should NOT reflect hover state (blue color).
			</div>
			<div>
				Note that due to CSS limitation, we are skipping the fix for IE 6. (We can fix it by adding CSS class, but probably not worth it.)
			</div>
			<listbox multiple="true" checkmark="true">
				<listitem>
					<listcell>
						Listitem 1
						<listbox multiple="true" checkmark="true">
							<listitem label="Listitem 2"/>
							<listitem label="Listitem 3"/>
						</listbox>
						<listbox checkmark="true">
							<listitem label="Listitem 4"/>
							<listitem label="Listitem 5"/>
						</listbox>
					</listcell>
				</listitem>
			</listbox>
			<tree multiple="true" checkmark="true">
				<treechildren>
					<treeitem>
						<treerow>
							<treecell>
								Treeitem 1
								<tree multiple="true" checkmark="true">
									<treechildren>
										<treeitem label="Treeitem 2"/>
										<treeitem label="Treeitem 3"/>
									</treechildren>
								</tree>
								<tree checkmark="true">
									<treechildren>
										<treeitem label="Treeitem 4"/>
										<treeitem label="Treeitem 5"/>
									</treechildren>
								</tree>
							</treecell>
						</treerow>
					</treeitem>
				</treechildren>
			</tree>
		</zk>`,
	);
	const checkSelection = async (cls: string, label: string) => {
		const seltr = "." + cls;
		const item1 = page.locator(`zk=${seltr}:contains(${label})`);
		await item1.click();
		const items = page.locator(`zk=${seltr} ${seltr}`);
		for (const item of await items.all()) {
			await expect(item, "should NOT see any of other Listitems/Treeitems selected.").not.toContainClass(
				`${cls}-seld`,
			);
		}
		await item1.hover();
		for (const item of await items.all()) {
			await expect(
				item,
				"the checkmark of other Listitems/Treeitems should NOT reflect hover state (blue color).",
			).not.toContainClass(`${cls}-over`);
		}
	};

	await checkSelection("z-listitem", "Listitem 1");
	await checkSelection("z-treerow", "Treeitem 1");
});
