import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2814504Test.scala.
test("B36-2814504", async ({ page }) => {
	await runZTL(
		`<window>
			First, click
			<button label="change label" onClick='i2.label = "test1"'/>
			and you will see the first treeitem's label changed to test1.
			Then, click
			<button label="change label" onClick='i1.label = "test2"'/>
			and you shall see nothing changed. Then, click the previous page
			and you will see the first treeitem is test2.

			<tree id="tree" width="400px" mold="paging" pageSize="2"
				onCreate="self.activePage= 1">
				<treecols sizable="true">
					<treecol label="Name" />
					<treecol label="Description" />
				</treecols>
				<treechildren>
					<treeitem>
						<treerow>
							<treecell id="i1" label="Item 1" />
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
									<treecell id="i2" label="Item 2.1" />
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
						</treechildren>
					</treeitem>
					<treeitem label="Item 3" />
				</treechildren>
			</tree>
			<button label="invalidate" onClick='tree.invalidate()'/>
		</window>`,
	);
	// the "change label" button that relabels Item 2.1
	await page.locator('zk=@window @button[label="change label"]:eq(0)').click();
	await expect(page.locator("zk=$i2").locator("zkn=cave")).toContainText("test1"); // its content
	// the "change label" button that relabels Item 1
	await page.locator('zk=@window @button[label="change label"]:eq(1)').click();
	await page.locator("zk=@paging").locator("zk=.z-paging-previous").click();
	await expect(page.locator("zk=$i1").locator("zkn=cave")).toContainText("test2"); // its content
});
