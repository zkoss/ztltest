import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2780144Test.scala.
test("B36-2780144", async ({ page }) => {
	await runZTL(
		`<zk>
			You should see the both tree are the same display.
			<tree zclass="z-dottree">
				<treechildren>
					<treeitem>
						<treerow>
							<treecell label="a" />
						</treerow>
						<treechildren>
							<treeitem>
								<treerow>
									<treecell label="b" />
								</treerow>
								<treechildren>
									<treeitem>
										<treerow>
											<treecell label="c" id="treecell1"/>
										</treerow>
									</treeitem>
									<treeitem visible="false">
										<treerow>
											<treecell label="d" />
										</treerow>
									</treeitem>
								</treechildren>
							</treeitem>
							<treeitem   visible="false" >
								<treerow>
									<treecell label="e"/>
								</treerow>
							</treeitem>
						</treechildren>
					</treeitem>
				</treechildren>
			</tree>
			<tree zclass="z-dottree" id="tree2">
				<treechildren>
					<treeitem>
						<treerow>
							<treecell label="a" />
						</treerow>
						<treechildren>
							<treeitem>
								<treerow>
									<treecell label="b" />
								</treerow>
								<treechildren>
									<treeitem>
										<treerow>
											<treecell label="c" id="treecell2"/>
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
	const treecell1 = page.locator("zk=$treecell1"); // "c" in the first tree
	const treecell2 = page.locator("zk=$treecell2"); // "c" in the second tree
	await expectEqual(
		prop(treecell1.locator("span").nth(1), "className"),
		prop(treecell2.locator("span").nth(1), "className"),
	);
});
