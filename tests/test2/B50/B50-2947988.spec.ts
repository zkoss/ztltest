import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2947988Test.scala.
test("B50-2947988", async ({ page }) => {
	await runZTL(
		`<zk>

			<zscript><![CDATA[
				java.util.ArrayList children = new java.util.ArrayList();
				children.add(new DefaultTreeNode("1", new java.util.ArrayList()));
				DefaultTreeModel model = new DefaultTreeModel(new DefaultTreeNode("ROOT",children));

				void removeItem () {
					testTree.setModel(null);
				}
			]]></zscript>
			<tree id="testTree" model="\${model}"/>
			<button id="add" label="Click me shouldn't have any error." onClick="removeItem()"/>


		</zk>`,
	);
	await page.locator("zk=$add").click();
	await expect(page.locator("zk=.z-treerow")).toHaveCount(0); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
