import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3085855Test.scala.
test("B50-3085855", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>If you see Item 2 in the tree, it is a bug.</li>
				</ol>
			]]></html>
			<tree width="400px">
				<treechildren>
					<treeitem>
						<treerow>
							<treecell label="Item 1" />
						</treerow>
					</treeitem>
					<treeitem visible="false">
						<treerow>
							<treecell />
						</treerow>
						<treechildren>
							<treeitem>
								<treerow>
									<treecell style="color: red" label="Item 2 (Bug!)" />
								</treerow>
							</treeitem>
						</treechildren>
					</treeitem>
				</treechildren>
			</tree>
		</zk>`,
	);
	await expect(page.locator("zk=.z-treerow:contains(Item 2)")).toHaveCount(0);
	await expect(page.locator("zk=.z-treerow:visible")).toContainText("Item 1");
});
