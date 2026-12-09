import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_480Test.scala.
test("B50-ZK-480", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>Open the Treeitem. You should NOT see javascript error.</div>
			<tree id="tree">
				<treechildren>
					<treeitem id="ti" label="Item 1" open="false">
						<treechildren>
							<treeitem draggable="true" label="Item 2" />
						</treechildren>
					</treeitem>
				</treechildren>
			</tree>
		</zk>`,
	);
	await page.locator("zk=.z-treerow").first().locator("zkn=icon").click(); // Item 1's open icon
	await expect(page.locator("zk=.z-treerow:contains(Item 2)")).toBeVisible(); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
