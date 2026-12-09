import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2519885Test.scala.
test("B35-2519885", async ({ page }) => {
	await runZTL(
		`<zk>
			1. Check two or three rows on first page.
			<separator/>
			2. Click the next button to go to the next page.
			<separator/>
			3. Check one row (you must check on the checkbox, not on the row), and then click the previous button to go back to first page.
			<separator/>
			4. You should see the first step checking some rows should be remained.
			<zscript>
				<![CDATA[
				import org.zkoss.zktest.test2.tree.BinaryTreeModel;

				BinaryTreeModel btm = new BinaryTreeModel(new ArrayList(new org.zkoss.zktest.test2.BigList(1000)));
				]]>
			</zscript>
			<tree id="tree" mold="paging" pageSize="15" model="&#36;{btm}" checkmark="true" multiple="true">
				<attribute name="onCreate">
					<![CDATA[
					tree.renderItemByPath(new int[]{1,1,1,1,1,1,1,1,1,1,1,1});
					tree.renderItemByPath(new int[]{0,0,0,0,0,0,0,0,0,0,0,0});
					]]>
				</attribute>
			</tree>
		</zk>`,
	);
	const rows = page.locator("zk=.z-treerow");
	const selected = page.locator("zk=.z-treerow-selected");
	const paging = page.locator("zk=@paging");

	// Verify that there isn't a selected node
	await expect(selected, "It should not be a selected nodes").toHaveCount(0);

	// Click on three nodes
	await rows.nth(2).click();
	await rows.nth(4).click();
	await rows.nth(6).click();

	// Verify that there are three selected nodes
	await expect(selected, "It should be three selected nodes").toHaveCount(3);

	// Click on next page button
	await paging.locator("zk=.z-paging-next").click();
	await expect(selected).toHaveCount(0); // the click's change has arrived

	// Click on one more row
	await rows.nth(1).click();

	// Click on previous page button
	await paging.locator("zk=.z-paging-previous").click();

	// Verify again that there are three selected nodes
	await expect(selected, "It should be three selected nodes").toHaveCount(3);

	// Click on next page button
	await paging.locator("zk=.z-paging-next").click();

	// Verify again that there is on selected node
	await expect(selected, "It should be one selected node on this page").toHaveCount(1);
});
