import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3314143Test.scala.
test("B50-3314143", async ({ page }) => {
	await runZTL(
		`<zk>
			Open the Treeitem. The dotted line should rendered correctly (NOT T shape).
			<tree id="tree" zclass="z-dottree">
				<treechildren>
					<treeitem label="Item" open="false">
						<treechildren>
							<treeitem label="Child Item" />
						</treechildren>
					</treeitem>
				</treechildren>
			</tree>
		</zk>`,
	);
	await page.locator("zk=.z-treerow").first().locator("zkn=open").click(); // "Item"'s open icon
	await expect(page.locator("zk=.z-treerow:contains(Child)")).toHaveCount(1);
});
