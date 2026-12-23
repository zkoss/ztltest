import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2375Test.scala.
test("B70-ZK-2375", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<zk>
			<label multiline="true">
    1. Open tree node 1, 3, 7, 15, 31, 63, 127, 255
    2. Navigate to page 2 then navigate back to page 1
    3. Close tree node 255
    4. Should see tree node 4, 8 (bug if not seeing).
    </label>
			<window apply="org.zkoss.bind.BindComposer" viewModel="@id('vm') @init('org.zkoss.zktest.test2.B70_ZK_2375_TreeVM')">
				<paging id="paging" pageSize="15" totalSize="@load(vm.totalsize)" />
				<tree id="tree" model="@load(vm.model)" mold="paging" paginal="\${paging}" rows="15">
					<treecols>
						<treecol label="Col" />
					</treecols>
					<template name="model" var="each">
						<treeitem value="@load(each)">
							<treerow>
								<treecell label="t\${each}" />
							</treerow>
						</treeitem>
					</template>
				</tree>
			</window>
		</zk>`,
	);
	const icons = page.locator("zk=.z-tree-icon");
	// each opened node's first child
	const firstChildren = ["t3", "t7", "t15", "t31", "t63", "t127", "t255", "t511"];
	for (let i = 0; i < 8; i++) {
		await icons.nth(i).click();
		const child = page.locator(`zk=span.z-treecell-text:contains(${firstChildren[i]})`);
		await expect(child).toBeVisible(); // the node's children have arrived
	}
	await page.locator("zk=.z-paging-next").click();
	await page.locator("zk=.z-paging-previous").click();
	await icons.nth(7).click();
	await expect(page.locator("zk=span.z-treecell-text:contains(t8)"), "node t8 should exist.").toHaveCount(1);
});
