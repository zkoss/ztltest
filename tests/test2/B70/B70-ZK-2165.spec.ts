import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2165Test.scala.
test("B70-ZK-2165", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				should see all tree item is loaded
			</div>
			<zscript><![CDATA[
				int size = 300;
				List l = new ArrayList();
				for (int i = 0; i < size; i++)
					l.add(i);
				ListModel ls = new ListModelList(l);
				List parent = new ArrayList();
				for (int i = 0; i < size; i++) {
					final List children = new ArrayList();
					for (int j = 0; j < size; j++) {
						children.add(new DefaultTreeNode("Child node " + j));
					}
					parent.add(new DefaultTreeNode("Node " + i, children));
				}
				TreeNode root = new DefaultTreeNode("root", parent);
				DefaultTreeModel model = new DefaultTreeModel(root);
			]]>
			</zscript>
			<window>
				<hlayout>
					<tree hflex="1" height="500px" model="\${model}"
						mold="paging" span="true" pageSize="150">
						<treecols sizable="true">
							<treecol label="Column 1" />
						</treecols>
					</tree>
					<!-- pageSize larger than model size causes error -->
					<tree hflex="1" height="500px" model="\${model}"
						mold="paging" pageSize="300" span="true">
						<treecols sizable="true">
							<treecol label="Column 1" />
						</treecols>
					</tree>
				</hlayout>
			</window>
		</zk>`,
	);
	const tree0 = page.locator("zk=.z-tree");
	await verScroll(tree0.first(), 1.0); // the left tree
	await expect(
		tree0.locator("zk=.z-treerow:contains(Node 149)").first(),
		"should see all tree item is loaded",
	).toBeAttached();

	const tree1 = page.locator("zk=.z-tree").nth(1); // the right tree
	await verScroll(tree1, 1.0);
	await expect(
		tree1.locator("zk=.z-treerow:contains(Node 299)"),
		"should see all tree item is loaded",
	).toHaveCount(1);
});
