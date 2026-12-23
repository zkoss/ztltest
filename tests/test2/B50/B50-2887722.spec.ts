import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2887722Test.scala.
test("B50-2887722", async ({ page }) => {
	await runZTL(
		`<zk>
			Please check the dot in the tree displays correctly. (Item 2.2 should not connect to Item 3)
			<tree id="tree" width="400px" rows="8" zclass="z-dottree">
				<treecols sizable="true">
					<treecol label="Name" />
					<treecol label="Description" />
				</treecols>
				<treechildren>
					<treeitem>
						<treerow>
							<treecell label="Item 1" />
							<treecell label="Item 1 description" />
						</treerow>
					</treeitem>
					<treeitem>
						<treerow>
							<treecell label="Item 2" />
							<treecell label="Item 2 description" />
						</treerow>
						<treechildren>
							<treeitem>
								<treerow>
									<treecell label="Item 2.1" />
								</treerow>
								<treechildren>
									<treeitem>
										<treerow>
											<treecell label="Item 2.1.1" />
										</treerow>
									</treeitem>
									<treeitem>
										<treerow>
											<treecell label="Item 2.1.2" />
										</treerow>
									</treeitem>
								</treechildren>
							</treeitem>
							<treeitem>
								<treerow>
									<treecell label="Item 2.2" />
								</treerow>
								<treechildren>
									<treeitem>
										<treerow>
											<treecell label="Item 2.2.1" />
										</treerow>
									</treeitem>
								</treechildren>
							</treeitem>
						</treechildren>
					</treeitem>
					<treeitem label="Item 3" />
				</treechildren>
			</tree>
		</zk>`,
	);
	await expect(page.locator('zk=@treecell[label="Item 3"]').locator(":scope > *")).toHaveCount(1);
});
