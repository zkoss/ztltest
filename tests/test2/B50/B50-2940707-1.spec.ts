import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2940707_1Test.scala.
test("B50-2940707-1", async ({ page }) => {
	await runZTL(
		`<vbox>
			<html>
				<![CDATA[
					<ol>
						<li>Press button 1. You shall see the layout nothing changed.</li>
						<li>Press button 2. You shall see the layout nothing changed again.</li>
						<li>Press button 3. You shall see Item 2.2.1 removed and the "triangle" icon before Item 2.2
							removed.</li>
						<li>Reload this test case.</li>
						<li>Press button 4. You shall see Item 2.2.1 removed and the "triangle"
							icon before Item 2.2. removed.</li>
						<li>Select 2.1, 2.1.1 and 2.1.2</li>
						<li>Press button 2. You shall see the selection remains the same, i.e., all these three items being selected</li>
						<li>Unselect 2.1.1</li>
						<li>Press button 2 again. You shall see selection remains the same, i.e., 2.1 and 2.1.2 are both selected</li>
						<li>Otherwise, it is a bug!</li>
					</ol>
				]]>
			</html>
			<tree id="tree" width="400px" rows="8" checkmark="true" multiple="true">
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
							<treeitem id="item221parent">
								<treerow>
									<treecell label="Item 2.2" />
								</treerow>
								<treechildren id="item221">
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
			<button id="btn1" label="1. invalidate item 2.2"
				onClick="item221parent.invalidate();"/>
			<button id="btn2" label="2. invalidate item 2.1 and item 2.2"
				onClick="item221parent.parent.invalidate();"/>
			<button id="btn3" label="3. detach item 2.2.1" onClick="item221.detach();"/>
			<button id="btn4" label="4. detach item 2.2.1 and invalidate item 2.2"
				onClick="item221.detach();item221parent.invalidate();"/>
		</vbox>`,
	);
	const rows = page.locator("zk=.z-treechildren tr.z-treerow");
	const selected = page.locator("zk=.z-treerow-selected");
	const btn2 = page.locator("zk=$btn2");
	await page.locator("zk=$btn4").click();
	await expect(rows).toHaveCount(7);
	await expect(page.locator("zk=.z-treechildren tr.z-treerow:eq(6)")).toContainText("Item 3");
	await page.locator("zk=.z-treerow-checkbox:eq(2)").click();
	await page.locator("zk=.z-treerow-checkbox:eq(3)").click();
	await page.locator("zk=.z-treerow-checkbox:eq(4)").click();
	await expect(selected).toHaveCount(3);
	await btn2.click();
	await waitResponse(); // the checks below must see the reply
	await expect(rows).toHaveCount(7);
	await expect(selected).toHaveCount(3);
	await expect(page.locator("zk=.z-treerow-selected:eq(0) .z-treecell")).toContainText("Item 2.1");
	await expect(page.locator("zk=.z-treerow-selected:eq(1) .z-treecell")).toContainText("Item 2.1.1");
	await expect(page.locator("zk=.z-treerow-selected:eq(2) .z-treecell")).toContainText("Item 2.1.2");
	await page.locator("zk=.z-treerow-checkbox:eq(2)").click();
	await expect(selected).toHaveCount(2);
	await btn2.click();
	await waitResponse(); // the checks below must see the reply
	await expect(selected).toHaveCount(2);
	await expect(page.locator("zk=.z-treerow-selected:eq(0) .z-treecell")).toContainText("Item 2.1");
	await expect(page.locator("zk=.z-treerow-selected:eq(1) .z-treecell")).toContainText("Item 2.1.2");
});
