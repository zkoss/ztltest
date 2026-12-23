import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3095549_1Test.scala.
test("B50-3095549-1", async ({ page }) => {
	await runZTL(
		`<zk>
			If we open the tree node 'Item 1' and click button to add 'Item
			1-3', the order is correct.
			<separator />
			Reload again, If we don't open the tree node and click button to add
			'Item 1-3', open the tree node 'Item 1', the order should be correct
			as the same as previous.
			<separator />
			<button label="Add Item 1-3">
				<attribute name="onClick">
					Treeitem item = new Treeitem();
					item.setParent(treechildren1);
					Treerow row = new Treerow();
					row.setParent(item);
					row.appendChild(new Treecell("Item 1-3"));
				</attribute>
			</button>
			<separator height="50px" />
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
									<treecell label="Item 1-1" />
								</treerow>
							</treeitem>
							<treeitem open="false">
								<treerow>
									<treecell label="Item 1-2" />
								</treerow>
							</treeitem>
						</treechildren>
					</treeitem>
				</treechildren>
			</tree>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await waitResponse(); // "Item 1-3" must be added while "Item 1" is still closed
	await page.locator("zk=.z-treerow").first().locator("zkn=icon").click(); // "Item 1"'s open icon
	await expect(page.locator("zk=@treerow")).toHaveCount(4);
	await expect(page.locator("zk=@treerow:eq(3)")).toContainText("Item 1-3");
});
