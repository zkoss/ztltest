import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1822575Test.scala.
test("B30-1822575", async ({ page }) => {
	await runZTL(
		`<zk>
			Change window's height, component won't resize
			<button id="btn1" label="Set window to 30%">
				<attribute name="onClick">win.setHeight("30%");</attribute>
			</button>
			<button id="btn2" label="invalidate Tree" onClick='win.getFellow("tree2").invalidate()'/>
			<window title = "Win" id="win" height="100%" width="90%" border="normal">
				<tree id="tree2" vflex="true">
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
						</treeitem>
						<treeitem label="Item 3" />
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
						<treeitem>
							<treerow>
								<treecell label="Item 1" />
								<treecell label="Item 1 description" />
							</treerow>
						</treeitem>
					</treechildren>
				</tree>
			</window>
		</zk>`,
	);
	const btn1 = page.locator("zk=$btn1");
	const btn2 = page.locator("zk=$btn2");
	const cave = page.locator("zk=$win").locator("zkn=cave"); // the window's content area
	const tree2 = page.locator("zk=$tree2");
	const winHgh = await measure(cave, "height");
	const treeHgh = await measure(tree2, "outerHeight");
	await expectEqualWithin(treeHgh, winHgh, 1, "the tree should fill the window");
	await btn1.click();
	await expect(measure(cave, "height")).toBeLessThan(winHgh); // the click's change has arrived
	await expectEqualWithin(
		measure(tree2, "outerHeight"),
		measure(cave, "height"),
		1,
		"the tree should follow the window's height",
	);
	await expect(measure(cave, "height"), "the window should shrink to 30%").toBeLessThanOrEqual(winHgh * 0.3);
	await expect(measure(tree2, "outerHeight"), "the tree should shrink with the window").toBeLessThanOrEqual(
		treeHgh * 0.3,
	);
	await btn2.click();
	await waitResponse(); // the checks below must see the redrawn tree
	await expectEqualWithin(
		measure(tree2, "outerHeight"),
		measure(cave, "height"),
		1,
		"the tree should still fill the window after it is redrawn",
	);
	await expect(measure(cave, "height"), "the window should stay at 30%").toBeLessThanOrEqual(winHgh * 0.3);
	await expect(measure(tree2, "outerHeight"), "the redrawn tree should stay small").toBeLessThanOrEqual(
		treeHgh * 0.3,
	);
});
