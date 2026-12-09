import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2936132_1Test.scala.
test("B50-2936132-1", async ({ page }) => {
	await runZTL(
		`<zk>
			If we open the tree node 'Item 1' and click button to add 'Item 1-3', the
			order is correct.
			<separator/>
			Reload again, If we don't open the tree node and click button to add 'Item
			1-3', open the tree node 'Item 1', the order should be correct as the same as previous.
			<separator/>
			<button id="btn" label="Add Item 1-3">
				<attribute name="onClick">
					Treeitem item = new Treeitem();
					item.setParent(treechildren1);
					Treerow row = new Treerow();
					row.setParent(item);
					row.appendChild(new Treecell("Item 1-3"));
				</attribute>
			</button>
			<separator height="50px"/>
			<tree width="500px">
				<treecols>
					<treecol label="treecol 1" />
				</treecols>
				<treechildren>
					<treeitem open="false">
						<treerow>
							<treecell label="Item 1" />
						</treerow>
						<treechildren id="treechildren1">
							<treeitem open="false">
								<treerow>
									<treecell label="Item 1-1"/>
								</treerow>
							</treeitem>
							<treeitem open="false">
								<treerow><treecell label="Item 1-2"/></treerow>
							</treeitem>
						</treechildren>
					</treeitem>
					<treeitem id="treeitem2" open="false">
						<treerow id="treerow2">
							<treecell label="Item 2" />
						</treerow>
						<treechildren>
							<treeitem>
								<treerow>
									<treecell label="Item 2-1"/>
								</treerow>
							</treeitem>
						</treechildren>
					</treeitem>
					<treeitem open="false">
						<treerow>
							<treecell label="Item 3" />
						</treerow>
					</treeitem>
				</treechildren>
			</tree>
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	await waitResponse(); // the open below must come after the reply, which adds "Item 1-3" to the closed "Item 1"
	await page.locator("zk=.z-treerow:eq(0)").locator("zkn=icon").click(); // "Item 1"'s open icon
	await expect(page.locator("zk=tr.z-treerow")).toHaveCount(6);
	await expect(page.locator("zk=.z-treecell:eq(1)").locator("zkn=cave")).toContainText("Item 1-1"); // its content
	await expect(page.locator("zk=.z-treecell:eq(2)").locator("zkn=cave")).toContainText("Item 1-2"); // its content
	await expect(page.locator("zk=.z-treecell:eq(3)").locator("zkn=cave")).toContainText("Item 1-3"); // its content
});
