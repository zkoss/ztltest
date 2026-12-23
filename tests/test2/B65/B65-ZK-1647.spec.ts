import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1647Test.scala.
test("B65-ZK-1647", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
	1. Should not see horizontal scrollbar showed.
	2. Pink area should be twice as wide as the blue area.
	</label>
			<separator />
			<hbox width="400px">
				<tree hflex="1">
					<treecols>
						<treecol hflex="1" />
						<treecol hflex="2" />
						<treecol width="50px"/>
					</treecols>
					<treechildren>
						<treeitem>
							<treerow>
								<treecell label="Item 1" style="background: cyan" />
								<treecell label="Item 1" style="background: pink" />
								<treecell label="Item 1" />
							</treerow>
						</treeitem>
					</treechildren>
				</tree>
			</hbox>
		</zk>`,
	);
	await expect
		.poll(
			async () =>
				(await measure(page.locator("zk=.z-tree-body"), "width")) >=
				(await measure(page.locator("zk=.z-treerow"), "width")),
			{ message: "Should not see horizontal scrollbar showed." },
		)
		.toBe(true);
	const cyanWidth = await measure(page.locator("zk=.z-treecell[style*=cyan]"), "outerWidth");
	await expectEqualWithin(measure(page.locator("zk=.z-treecell[style*=pink]"), "outerWidth"), 2 * cyanWidth, 2);
});
