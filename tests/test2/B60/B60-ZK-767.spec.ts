import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_767Test.scala.
test("B60-ZK-767", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[//@DECLARATION
				class MyTreeNode extends org.zkoss.zul.DefaultTreeNode {
					public MyTreeNode(String data, MyTreeNode[] children) {
						super(data, children);
					}
					public MyTreeNode(String data) {
						super(data);
					}
				}
			]]></zscript>
			<zscript><![CDATA[
				MyTreeNode root = new MyTreeNode("Root", new MyTreeNode[] {});
				String[] labs = new String[] { "A", "B", "C" };
				for (int i = 0; i < 3; i++) {
					MyTreeNode ni = new MyTreeNode(labs[i] + i, new MyTreeNode[] {});
					for (int j = 0; j < 3; j++) {
						MyTreeNode nj = new MyTreeNode(ni.getData() + "-" + j, new MyTreeNode[] {});
						for (int k = 0; k < 2; k++)
							nj.add(new MyTreeNode(nj.getData() + "-" + k));
						ni.add(nj);
					}
					root.add(ni);
				}
				org.zkoss.zul.DefaultTreeModel model = new org.zkoss.zul.DefaultTreeModel(root);
				org.zkoss.zul.DefaultTreeModel model2 = new org.zkoss.zul.DefaultTreeModel(root);
				model.addSelectionPath(new int[] { 1, 1 });
				model.addOpenPath(new int[] { 0, 1 });
			]]></zscript>
			<div>
				<div>1. Open A0 in Tree 1. You should see A0-1 already opened.</div>
				<div>2. Open B1 in Tree 1. You should see B1-1 already selected.</div>
				<div>3. Click "Open 0,1", and open A0 in Tree 2. You should see A0-1 already opened.</div>
				<div>4. Click "Select 1,1", and open B1 in Tree 2. You should see B1-1 already selected.</div>
			</div>
			<separator />
			Tree 1
			<tree id="treeOne" model="\${model}" width="500px">
				<treecols>
					<treecol label="name"/>
				</treecols>
				<template name="model" >
					<treeitem value="\${each}">
						<treerow>
							<treecell label="\${each.data}"/>
						</treerow>
					</treeitem>
				</template>
			</tree>
			Tree 2
			<tree id="treeTwo" model="\${model2}" width="500px">
				<treecols>
					<treecol label="name"/>
				</treecols>
				<template name="model" >
					<treeitem value="\${each}">
						<treerow>
							<treecell label="\${each.data}"/>
						</treerow>
					</treeitem>
				</template>
			</tree>
			<hlayout>
				<button id="btnOne" label="Open 0,1" onClick="model2.addOpenPath(new int[]{0,1})" />
				<button id="btnTwo" label="Select 1,1" onClick="model2.addSelectionPath(new int[]{1,1})" />
			</hlayout>
		</zk>`,
	);
	const treeOne = page.locator("zk=$treeOne");
	const treeTwo = page.locator("zk=$treeTwo");
	const btnOne = page.locator("zk=$btnOne");
	const btnTwo = page.locator("zk=$btnTwo");

	const treeOneIcoA = treeOne.locator("zk=.z-treerow:contains(A0)").first().locator("zkn=icon"); // A0's open icon
	const treeOneIcoB = treeOne.locator("zk=.z-treerow:contains(B1)").first().locator("zkn=icon"); // B1's open icon
	const treeTwoIcoA = treeTwo.locator("zk=.z-treerow:contains(A0)").first().locator("zkn=icon"); // A0's open icon
	const treeTwoIcoB = treeTwo.locator("zk=.z-treerow:contains(B1)").first().locator("zkn=icon"); // B1's open icon

	await treeOneIcoA.click();
	await expect(
		treeOne.locator("zk=.z-treerow:contains(A0-1)").first().locator("zkn=icon"), // A0-1's open icon
		"A0-1 of Tree 1 should already opened",
	).toContainClass("z-tree-open");
	await treeOneIcoB.click();
	await expect(
		treeOne.locator("zk=.z-treerow.z-treerow-selected:contains(B1-1)").first(),
		"B1-1 of Tree 1 should already selected",
	).toBeAttached();

	await btnOne.click();
	await treeTwoIcoA.click();
	await expect(
		treeTwo.locator("zk=.z-treerow:contains(A0-1)").first().locator("zkn=icon"), // A0-1's open icon
		"A0-1 of Tree 2 should already opened",
	).toContainClass("z-tree-open");
	await btnTwo.click();
	await treeTwoIcoB.click();
	await expect(
		treeTwo.locator("zk=.z-treerow.z-treerow-selected:contains(B1-1)").first(),
		"B1-1 of Tree 2 should already selected",
	).toBeAttached();
});
