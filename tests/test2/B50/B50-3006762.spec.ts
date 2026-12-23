import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3006762Test.scala.
test("B50-3006762", async ({ page }) => {
	await runZTL(
		`<zk>
			<tree id="tree" multiple="true">
				<treechildren>
					<treeitem>
						<treerow>
							<treecell label="1" />
						</treerow>
						<treechildren>
							<treeitem>
								<treerow>
									<treecell label="1.1" />
								</treerow>
								<treechildren>
									<treeitem>
										<treerow>
											<treecell label="1.1.1" />
										</treerow>
									</treeitem>
									<treeitem>
										<treerow>
											<treecell label="1.1.2" />
										</treerow>
									</treeitem>
									<treeitem>
										<treerow>
											<treecell label="1.1.3" />
										</treerow>
									</treeitem>
								</treechildren>
							</treeitem>
						</treechildren>
					</treeitem>
				</treechildren>
			</tree>
		</zk>`,
	);
	await page.locator('zk=@treecell[label="1.1.1"]').click();
	await page.locator("zk=@treerow").first().locator("zkn=icon").click(); // item 1's open icon
	await expect(page.locator('zk=@treecell[label="1.1"]')).toBeHidden(); // item 1 has closed
	const node = page.locator("zk=$tree").locator(":scope > *").first(); // its first child, the scrolling area
	await expectEqualWithin(prop(node, "clientHeight"), prop(node, "scrollHeight"), 1);
});
