import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2713338Test.scala.
test("B36-2713338", async ({ page }) => {
	await runZTL(
		`<zk>
			Select any tree item at the tree then click the button,

			the button should show "Not Null", if "Null" the it's a BUG.
			<zscript>
				import org.zkoss.zktest.test2.tree.BinaryTreeModel;
				import java.util.*;
				BinaryTreeModel btm = new BinaryTreeModel(new ArrayList(new org.zkoss.zktest.test2.BigList(1000)));
			</zscript>
			<tree id="tree" model="&#36;{btm}" />
			<button label="Test">
				<attribute name="onClick">
					if (tree.getSelectedItem().getValue() == null) {
						self.label = "Null";
					} else {
						self.label = "Not Null";
					}
				</attribute>
			</button>
		</zk>`,
	);
	await page.locator("zk=@treecell").first().click({ position: { x: 50, y: 2 } });
	const button = page.locator("zk=@button");
	await button.click();
	await expect(prop(button, "innerHTML")).toBe("Not Null");
});
