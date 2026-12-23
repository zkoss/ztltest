import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2971982Test.scala.
test("B50-2971982", async ({ page }) => {
	await runZTL(
		`<zk>
			Check "Second footer" is in third column
			<hbox>
				<listbox id="listbox" width="300px">
					<listhead>
						<listheader label="First" />
						<listheader label="Second" />
						<listheader label="Third" />
					</listhead>
					<listitem>
						<listcell label="test1" />
						<listcell label="test2" />
						<listcell label="test3" />
					</listitem>
					<listfoot>
						<listfooter span="2" label="2 span footer" />
						<listfooter label="Second footer" />
					</listfoot>
				</listbox>
				<separator />
				<tree id="tree" width="300px">
					<treecols>
						<treecol label="First" />
						<treecol label="Second" />
						<treecol label="Third" />
					</treecols>
					<treechildren>
						<treeitem>
							<treerow>
								<treecell label="test1" />
								<treecell label="test2" />
								<treecell label="test3" />
							</treerow>
						</treeitem>
					</treechildren>
					<treefoot>
						<treefooter span="2" label="2 span footer" />
						<treefooter label="Second footer" />
					</treefoot>
				</tree>
			</hbox>
		</zk>`,
	);
	await expect
		.poll(
			async () => {
				const listfootleft = await measure(page.locator("zk=.z-listfooter:contains(Second)"), "offsetLeft");
				const listcellleft = await measure(page.locator("zk=.z-listcell:contains(test3)"), "offsetLeft");
				const treefootleft = await measure(page.locator("zk=.z-treefooter:contains(Second)"), "offsetLeft");
				const treecellleft = await measure(page.locator("zk=.z-treecell:contains(test3)"), "offsetLeft");
				return listfootleft === listcellleft && treefootleft === treecellleft;
			},
			{ message: "Check 'Second footer' is in third column" },
		)
		.toBe(true);
});
