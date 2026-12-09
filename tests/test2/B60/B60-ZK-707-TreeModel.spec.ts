import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_707_TreeModelTest.scala.
test("B60-ZK-707-TreeModel", async ({ page }) => {
	await runZTL(
		`<window title="Test share TreeModel" border="normal">
			<zscript><![CDATA[
				ListModelList lm = new ListModelList(Arrays.asList(new String[]{"David", "Thomas","Steven"}));
				stm = new DefaultTreeModel(new DefaultTreeNode("ROOT",
						new DefaultTreeNode[]{
								new DefaultTreeNode("David"),
								new DefaultTreeNode("Thomas"),
								new DefaultTreeNode("Steven")}));


				ArrayList list = new ArrayList();
				ArrayList list2 = new ArrayList();
				int len = 10;
				for(int i = 0; i < len; i++) {
					list.add("item " + i);
					list2.add(new DefaultTreeNode("item " + i));
				}
				ListModelList lm2 = new ListModelList(list);

				stm2 = new DefaultTreeModel(
						new DefaultTreeNode("ROOT",
								Arrays.asList(new DefaultTreeNode[]{new DefaultTreeNode("root",list2)})));
			]]></zscript>
			Please test to open/close/select the treeitem, the both tree should be the same result.
			<tree id="treeOne" model="\${stm2}" mold="paging" pageSize="3" onSelect="">
				<template name="model">
					<treeitem label="\${each.data}"/>
				</template>
			</tree>
			<tree id="treeTwo" model="\${stm2}" onSelect="">
				<template name="model">
					<treeitem label="\${each.data}"/>
				</template>
			</tree>
		</window>`,
	);
	const treeOne = page.locator("zk=$treeOne");
	const treeTwo = page.locator("zk=$treeTwo");
	const treeOneIcon = treeOne.locator("zk=.z-treerow").first().locator("zkn=icon"); // "root"'s open icon
	const treeTwoIcon = treeTwo.locator("zk=.z-treerow").first().locator("zkn=icon"); // "root"'s open icon

	await treeOneIcon.click();
	await waitResponse(); // the checks below must see the reply
	await expect(treeOneIcon, "First tree should opened").toHaveCount(1);
	await expect(treeTwoIcon, "Second Tree should opened as first tree").toHaveCount(1);

	await treeTwoIcon.click();
	await expect(treeTwoIcon, "Second tree should closed").toHaveCount(1);
	await expect(treeOneIcon, "First Tree should closed as second tree").toHaveCount(1);
});
