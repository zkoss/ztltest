import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2951184Test.scala.
test("B50-2951184", async ({ page }) => {
	await runZTL(
		`<window>
			<html><![CDATA[
				<ol>
					<li>Click the arrow icon and the tree item shall be opened</li>
					<li>Click "1" and a dialog shall be shown</li>
				</ol>
			]]></html>
			<tree>
				<treechildren>
					<treeitem open="false">
						<treerow onClick='alert("row clicked")'>
							<treecell label="1"/>
						</treerow>
						<treechildren>
							<treeitem>
								<treerow>
									<treecell label="a"/>
								</treerow>
							</treeitem>
						</treechildren>
					</treeitem>
				</treechildren>
			</tree>
		</window>`,
	);
	const rows = page.locator("zk=.z-treerow");
	await expect(rows).toHaveCount(1);
	await rows.locator("zkn=icon").click(); // its open icon
	await expect(rows).toHaveCount(2);
	await page.locator("zk=.z-treecell").first().click(); // the "1" cell
	await expect(page.locator("zk=.z-window-highlighted")).toBeVisible();
});
