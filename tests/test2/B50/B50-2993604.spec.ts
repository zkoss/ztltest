import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2993604Test.scala.
test("B50-2993604", async ({ page }) => {
	await runZTL(
		`<zk>
			<button id="btn" label="change label" onClick='treecell.label="new Name"' />
			<tree>
				<treechildren>
					<treeitem>
						<treerow id="treerow">
							<treecell label="Item" id="treecell" />
						</treerow>
						<treechildren>
							<treeitem>
								<treerow>
									<treecell label="Item 1" />
								</treerow>
							</treeitem>
						</treechildren>
					</treeitem>
				</treechildren>
			</tree>
		</zk>`,
	);
	const treerow = page.locator("zk=$treerow");
	const openIcon = treerow.locator("zkn=open"); // "Item"'s open/close button
	await openIcon.click();
	await page.locator("zk=$btn").click();
	await expect(page.locator("zk=$treecell")).toHaveText("new Name"); // the click's change has arrived
	await openIcon.click();
	await expect(treerow.locator("zkn=icon")).toHaveClass(/down/); // the arrow in that button
});
