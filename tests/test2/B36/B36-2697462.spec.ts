import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2697462Test.scala.
test("B36-2697462", async ({ page }) => {
	await runZTL(
		`<zk>
			Select an item and un-select it. Now navigate to another page in the
			tree and come back. The un-selected item cannot now be selected,
			this is correct.
			<zscript>
				import org.zkoss.zktest.test2.tree.BinaryTreeModel;
				import java.util.*;
				BinaryTreeModel btm = new BinaryTreeModel(new ArrayList(new org.zkoss.zktest.test2.BigList(1000)));
				btm.setMultiple(true);
			</zscript>
			<tree id="tree" mold="paging" pageSize="15" model="&#36;{btm}"
				checkmark="true" multiple="true">
				<attribute name="onCreate">
					tree.renderItemByPath(new int[] { 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1 });
					tree.renderItemByPath(new int[] { 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 });
				</attribute>
			</tree>
		</zk>`,
	);
	const checkbox = page.locator("zk=@treerow").locator("zk=.z-treerow-checkbox").first(); // the first row's checkbox
	const paging = page.locator("zk=@paging");
	const firstRow = page.locator("zk=@treerow:eq(0)");
	await checkbox.click();
	await checkbox.click();
	await paging.locator("zk=.z-paging-next").click();
	await expect(firstRow).toHaveText("8"); // the next page has arrived
	await paging.locator("zk=.z-paging-previous").click();
	await expect(firstRow).toHaveText("1"); // the previous page has arrived
	await expect(firstRow).not.toContainClass("z-treerow-selected");
});
