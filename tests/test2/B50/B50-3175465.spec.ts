import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3175465Test.scala.
test("B50-3175465", async ({ page }) => {
	await runZTL(
		`<zk>
			Please open the treeitem "item" and you should see the treeitem "child item" is appended as its children.
			<tree mold="paging">
				<treechildren>
					<treeitem open="false">
						<treerow>
							<treecell label="item" />
						</treerow>
						<treechildren>
							<treeitem>
								<treerow>
									<treecell label="child item" />
								</treerow>
							</treeitem>
						</treechildren>
					</treeitem>
				</treechildren>
			</tree>
		</zk>`,
	);
	await expect(page.locator("zk=@treerow")).toHaveCount(1);
	await page.locator("zk=.z-treerow").locator("zkn=icon").click(); // its open icon
	await expect(page.locator("zk=@treerow")).toHaveCount(2);
	await expect(page.locator("zk=.z-treerow:eq(1)")).toContainText("child item");
});
