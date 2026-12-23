import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3013126Test.scala.
test("B50-3013126", async ({ page }) => {
	await runZTL(
		`<zk>
			1. Please select "Item 2.1"
			<separator/>
			2. Click the "disabled" button
			<separator/>
			3. The "Item 2" should not disappear.

			<tree id="tree" width="400px" rows="8">
				<treecols sizable="true">
					<treecol label="Name" />
					<treecol label="Description" />
				</treecols>
				<treechildren>
					<treeitem>
						<treerow>
							<treecell label="Item 1" />
							<treecell label="Item 1 description" />
						</treerow>
					</treeitem>
					<treeitem>
						<treechildren>
							<treeitem>
								<treerow>
									<treecell label="Item 2.1" />
								</treerow>
								<treechildren>
									<treeitem>
										<treerow>
											<treecell label="Item 2.1.1" />
										</treerow>
									</treeitem>
									<treeitem>
										<treerow>
											<treecell label="Item 2.1.2" />
										</treerow>
									</treeitem>
								</treechildren>
							</treeitem>
							<treeitem>
								<treerow>
									<treecell label="Item 2.2" />
								</treerow>
								<treechildren>
									<treeitem>
										<treerow>
											<treecell label="Item 2.2.1" />
										</treerow>
									</treeitem>
								</treechildren>
							</treeitem>
						</treechildren>
						<treerow>
							<treecell label="Item 2" />
							<treecell label="Item 2 description" />
						</treerow>
					</treeitem>
					<treeitem label="Item 3" />
				</treechildren>
			</tree>
			<zscript>
				boolean b = true;
			</zscript>
			<button label="disabled">
				<attribute name="onClick"><![CDATA[

					Treeitem selectItem = tree.getSelectedItem();
					Collection c=tree.getItems();
					Iterator ir=c.iterator();
					while(ir.hasNext()){
						Treeitem ti=(Treeitem)ir.next();

						if(selectItem!=null&&!selectItem.equals(ti)) {
							ti.setDisabled(b);
						}
					}
					b = !b;
				]]></attribute>
			</button>
		</zk>`,
	);
	await page.locator('zk=@treecell[label="Item 2.1"]').click();
	await page.locator("zk=@button").click();
	await expect(page.locator('zk=@treecell[label="Item 2"]')).toHaveCount(1);
	await page.locator("zk=@button").click();
	await expect(page.locator('zk=@treecell[label="Item 2"]')).toHaveCount(1);
});
