import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2395Test.scala.
test("B70-ZK-2395", async ({ page }) => {
	await runZTL();
	const check = async () => {
		// nth(0) is the one with the browser's scrollbars, on the left; nth(1) the one with ZK's, on the right
		const tree = page.locator("zk=@tree");
		const listbox = page.locator("zk=@listbox");
		const grid = page.locator("zk=@grid");
		await expectEqualWithin(
			measure(tree.nth(0).locator("zk=@treecol").last(), "offsetLeft"),
			measure(tree.nth(0).locator("zk=@treerow").first().locator("zk=@treecell").last(), "offsetLeft"),
			1,
		);
		await expectEqualWithin(
			measure(tree.nth(1).locator("zk=@treecol").last(), "offsetLeft"),
			measure(tree.nth(1).locator("zk=@treerow").first().locator("zk=@treecell").last(), "offsetLeft"),
			1,
		);

		await expectEqualWithin(
			measure(listbox.nth(0).locator("zk=@listheader").last(), "offsetLeft"),
			measure(listbox.nth(0).locator("zk=@listitem").first().locator("zk=@listcell").last(), "offsetLeft"),
			1,
		);
		await expectEqualWithin(
			measure(listbox.nth(1).locator("zk=@listheader").last(), "offsetLeft"),
			measure(listbox.nth(1).locator("zk=@listitem").first().locator("zk=@listcell").last(), "offsetLeft"),
			1,
		);

		await expectEqualWithin(
			measure(grid.nth(0).locator("zk=@column").last(), "offsetLeft"),
			measure(grid.nth(0).locator("zk=@row").first().locator("zk=.z-row-inner").last(), "offsetLeft"),
			1,
		);
		await expectEqualWithin(
			measure(grid.nth(1).locator("zk=@column").last(), "offsetLeft"),
			measure(grid.nth(1).locator("zk=@row").first().locator("zk=.z-row-inner").last(), "offsetLeft"),
			1,
		);
	};
	const buttons = page.locator("zk=@button");
	await check();

	await buttons.nth(0).click(); // "Fire Resize"
	await buttons.nth(2).click(); // "show3" above the left lists
	await expect(page.locator("zk=$ccc3")).toBeVisible(); // the click's change has arrived
	await check();

	await buttons.nth(1).click(); // "show1" above the left lists
	await buttons.nth(3).click(); // "show1" above the right lists
	await expect(page.locator("zk=$ddd1")).toBeVisible(); // the click's change has arrived
	await check();
});
