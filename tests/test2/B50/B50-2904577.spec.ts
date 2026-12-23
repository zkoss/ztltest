import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2904577Test.scala.
test("B50-2904577", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				void addTreeItem(Treerow tr) {
					Treeitem item = (Treeitem) tr.getParent();
					if (item.getTreechildren()==null) {
						Treechildren tc = new Treechildren();
						for (int i = 0; i < 5; i++) {
							tc.appendChild(getTreeItem(i));
						}
						item.appendChild(tc);
					}
				}

				public getTreeItem(int i) {
					Treeitem ti = new Treeitem();
					Treerow tr = new Treerow();
					tr.appendChild(new Treecell("Item " + i));
					tr.addEventListener(Events.ON_CLICK, new EventListener() {
						public void onEvent(Event arg0) throws Exception {
							Treerow row = (Treerow) arg0.getTarget();
							addTreeItem(row);
						}
					});
					ti.appendChild(tr);
					ti.setOpen(true);
					return ti;
				}

			]]></zscript>

			<tree id="tree" width="400px" rows="8">
				<treecols sizable="true">
					<treecol label="Name" />
				</treecols>
				<treechildren>
					<treeitem>
						<treerow>
							<attribute name="onClick">
								addTreeItem(self);
							</attribute>
							<treecell label="Please Click Me, you should see 5 items added below." />
						</treerow>
					</treeitem>
				</treechildren>
			</tree>
		</zk>`,
	);
	const rows = page.locator("zk=.z-treerow");
	const before = await rows.count();
	await page.locator("zk=.z-treecell").click({ position: { x: 5, y: 5 } });
	await expect(rows).toHaveCount(before + 5);
});
