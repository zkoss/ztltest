import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2991309Test.scala.
test("B50-2991309", async ({ page }) => {
	await runZTL(
		`<zk>
			1. Click the cell in the tree,
			<tree id="tree" width="500px">
				<treechildren>
					<treeitem id="item">
						<treerow>
							<treecell label="cell" />
						</treerow>
					</treeitem>
				</treechildren>
			</tree>
			<separator/>
			2. Click this
			<button id="btn" label="Invalidate">
				<attribute name="onClick">
					item.invalidate();
					String function =  	"					function compareSelectedItem (treeUuid, itemUuid, msgUuid) {"
						+ "						var tree = zk.Widget.$(treeUuid),"
						+ "							selectedItem = tree.getSelectedItem(),"
						+ "							itemUuid = zk.Widget.$(itemUuid);"
						+ "						if (selectedItem.$oid != itemUuid.$oid) {"
						+ "							zk.Widget.$(msgUuid).setValue(\\"Wrong: Treeitem and selected item are not the same\\");"
						+ "						}"
						+ "					}";
					Clients.evalJavaScript(function + " compareSelectedItem('" + tree.getUuid() +
						"', '" + item.getUuid() +
						"', '" + msg.getUuid() + "');");
				</attribute>
			</button>
			<separator/>
			3. Check if has error message:
			<label id="msg" style="color: red;" ></label>

		</zk>`,
	);
	await page.locator("zk=$item").click();
	await page.locator("zk=$btn").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=$msg")).toHaveText("");
});
