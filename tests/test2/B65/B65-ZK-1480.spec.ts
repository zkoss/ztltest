import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1480Test.scala.
test("B65-ZK-1480", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				import java.util.ArrayList;
				import org.zkoss.zul.DefaultTreeModel;
				import org.zkoss.zul.DefaultTreeNode;

				ArrayList children = new ArrayList();
				children.add(new DefaultTreeNode("Child1"));
				children.add(new DefaultTreeNode("Child2"));
				DefaultTreeNode root = new DefaultTreeNode("Root", children);
				DefaultTreeModel model = new DefaultTreeModel(root);
				void remove() {
					root.remove(1);
				}
			]]></zscript>
			<window title="title" border="normal">
				Click "Remove Child2" button directly without open the Bandbox, should not see JS error message.<separator/>
				<bandbox id="bd" mold="rounded">
					<bandpopup>
						<tree id="tree" width="300px" model="\${model}"/>
					</bandpopup>
				</bandbox>
				<button id="removeChild2" label="Remove Child2" onClick="remove()"/>
			</window>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-errorbox"), "should not see any error message.").toHaveCount(0);
});
