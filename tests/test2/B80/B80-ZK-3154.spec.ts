import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3154Test.scala.
test("B80-ZK-3154", async ({ page }) => {
	await runZTL();
	const tree = page.locator("zk=.z-tree");
	const paging = page.locator("zk=.z-tree-paging-bottom .z-paging");
	const pagingShownThoughRowsFit = async () => {
		if (!(await paging.count()) || !(await prop(paging, "offsetHeight"))) return false;
		const rows = await tree.locator("zk=.z-treerow").all();
		let shownRowsHeight = 0;
		for (const row of rows) shownRowsHeight += (await row.boundingBox())?.height ?? 0;
		const allRowsHeight = (shownRowsHeight / rows.length) * (await attr(paging, "totalSize"));
		const roomWithoutPaging =
			(await prop(tree.locator("zk=.z-tree-body"), "clientHeight")) + (await prop(paging, "offsetHeight"));
		return allRowsHeight <= roomWithoutPaging;
	};
	await expect
		.poll(pagingShownThoughRowsFit, {
			message: "the tree should show a paging bar only when its rows do not fit without it",
		})
		.toBe(false);
	if ((await themeName()) === "iceblue") {
		await expect(paging, "under IceBlue the tree should show only one page").toBeHidden();
	}
});
