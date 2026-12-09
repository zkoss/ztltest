import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/issue/Z60_B00967GroupModel_1Test.scala.
test("Z60-B00967GroupModel-1", async ({ page }) => {
	await runZTL(`<include src="/bind/issue/B00967GroupModel.zul"/>`);

	const grid = page.locator("zk=$grid");
	const groups = grid.locator("zk=@group");
	const groupfoots = grid.locator("zk=@groupfoot");
	const rows = grid.locator("zk=@row");

	await expect(groups).toHaveCount(3);
	await expect(groupfoots).toHaveCount(3);
	await expect(rows).toHaveCount(5);

	await expect(groups.nth(0)).toHaveText("Fruits");
	await expect(groups.nth(1)).toHaveText("Seafood");
	await expect(groups.nth(2)).toHaveText("Vegetables");

	await expect(groupfoots.nth(0).locator("zk=@label")).toHaveText("1");
	await expect(groupfoots.nth(1).locator("zk=@label")).toHaveText("2");
	await expect(groupfoots.nth(2).locator("zk=@label")).toHaveText("2");

	await expect(rows.nth(0).locator("zk=@label").nth(1)).toHaveText("Apples");
	await expect(rows.nth(1).locator("zk=@label").nth(1)).toHaveText("Salmon");
	await expect(rows.nth(2).locator("zk=@label").nth(1)).toHaveText("Shrimp");
	await expect(rows.nth(3).locator("zk=@label").nth(1)).toHaveText("Asparagus");
	await expect(rows.nth(4).locator("zk=@label").nth(1)).toHaveText("Beets");
});
