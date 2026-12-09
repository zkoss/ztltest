import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1686Test.scala.
test("B65-ZK-1686", async ({ page }) => {
	await runZTL(
		`<zk>
			Click next page button, should not see js error.
			<window>
				<tree mold="paging" pageSize="3">
					<treecols>
						<treecol label="Test" />
						<treecol label="Test" />
						<treecol label="Test" />
						<treecol label="Test" />
					</treecols>
					<treechildren>
						<treeitem draggable="true" label="Test" />
						<treeitem draggable="true" label="Test" />
						<treeitem draggable="true" label="Test" />
						<treeitem draggable="true" label="Test" />
					</treechildren>
				</tree>
			</window>
		</zk>`,
	);
	await page.locator("zk=@paging").locator("zk=.z-paging-next").click();
	await expect(page.locator("zk=@treerow")).toHaveCount(1); // the click's change has arrived
	await expect(page.locator("zk=.z-error"), "should not see js error.").toHaveCount(0);
});
