import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_701_TreeTest.scala.
test("F60-ZK-701-Tree", async ({ page }) => {
	await runZTL(
		`<zk>
			<vbox id="vb">
				1. Please select one item on the tree.
				<separator />
				2. Press the "Clone" button (it should not show any exception)
				<separator />
				3. Please select another item on the top tree and then click the "Path" head to sort it.
				<separator />
				4. The sorting and the selection cannot apply to the bottom list. (That is the feature)
				<button id="btn" label="Clone">
					<attribute name="onClick">{
						Object l = tree.clone();
						l.setId("dst" + ++cnt);
						vb.insertBefore(l, self);
					}</attribute>
				</button>
				<zscript><![CDATA[
					import org.zkoss.zk.ui.util.ComponentCloneListener;
					int cnt = 0;
					public class CloneableModel extends org.zkoss.zul.DefaultTreeModel implements ComponentCloneListener, Cloneable {
						public CloneableModel(Object d) {
							super(d);
						}
						public Object willClone(Component comp) {
							return clone();
						}
					}
					TreeitemRenderer render = new org.zkoss.zktest.test2.tree.DirectoryTreeitemRenderer();
					DefaultTreeModel model = new CloneableModel(org.zkoss.zktest.test2.tree.PackageData.getRoot());
				]]></zscript>
				<tree id="tree" width="830px" itemRenderer="\${render}" model="\${model}">
					<treecols>
						<treecol hflex="3" label="Path" sort="auto"/>
						<treecol hflex="5" label="Description" />
						<treecol hflex="2" label="Size" />
					</treecols>
				</tree>
			</vbox>
		</zk>`,
	);
	const tree = page.locator("zk=$tree");
	const btn = page.locator("zk=$btn");
	const selectItem = async (wgt: Locator, content: string) => {
		await wgt.locator(`zk=.z-treerow:contains(${content})`).click();
	};
	const isSelected = async (wgt: Locator, content: string, selected: boolean) => {
		if (selected) {
			await expect(
				wgt.locator(`zk=.z-treerow-selected:contains(${content})`),
				`The item contains ${content} should be selected`,
			).toHaveCount(1);
		} else {
			await expect(
				wgt.locator(`zk=.z-treerow-selected:contains(${content})`),
				`The item contains ${content} should not be selected`,
			).toHaveCount(0);
		}
	};
	const verifyOrder = async (wgt: Locator, content: string, order: number) => {
		await expect(
			prop(wgt.locator("zk=.z-treerow").nth(order), "innerHTML"),
			`The ${order} th element should contains ${content}`,
		).toContain(content);
	};
	await selectItem(tree, "/src");
	await btn.click();
	const clonedTree = page.locator("zk=.z-tree").nth(0); // the clone, above the tree
	await expect(page.locator("zk=.z-tree")).toHaveCount(2); // the click's change has arrived
	await isSelected(tree, "/src", true);
	await isSelected(clonedTree, "/src", true);
	await selectItem(clonedTree, "/doc");
	await clonedTree.locator("zk=.z-treecol:contains(Path)").first().click();
	const clonedRows = clonedTree.locator("zk=.z-treerow");
	await expect(clonedRows.first()).toContainText("/dist"); // the click's change has arrived
	await isSelected(tree, "/doc", false);
	await isSelected(clonedTree, "/doc", true);
	await verifyOrder(tree, "/doc", 0);
	await verifyOrder(clonedTree, "/doc", 5);
});
