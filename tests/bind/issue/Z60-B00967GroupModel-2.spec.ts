import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/issue/Z60_B00967GroupModel_2Test.scala.
test("Z60-B00967GroupModel-2", async ({ page }) => {
	await runZTL(`<include src="/bind/issue/B00967GroupModelListbox.zul"/>`);

	const listbox = page.locator("zk=$listbox");
	const groups = listbox.locator("zk=@listgroup");
	const groupfoots = listbox.locator("zk=@listgroupfoot");
	const items = listbox.locator("zk=@listitem");
	const l1 = page.locator("zk=$l1");
	const sel1 = page.locator("zk=$sel1");
	const sel2 = page.locator("zk=$sel2");

	await expect(groups).toHaveCount(3);
	await expect(groupfoots).toHaveCount(3);
	await expect(items).toHaveCount(5);

	await expect(groups.nth(0).locator("zk=@listcell")).toHaveText("Fruits");
	await expect(groups.nth(1).locator("zk=@listcell")).toHaveText("Seafood");
	await expect(groups.nth(2).locator("zk=@listcell")).toHaveText("Vegetables");

	await expect(groupfoots.nth(0).locator("zk=@listcell")).toHaveText("1");
	await expect(groupfoots.nth(1).locator("zk=@listcell")).toHaveText("2");
	await expect(groupfoots.nth(2).locator("zk=@listcell")).toHaveText("2");

	await expect(items.nth(0).locator("zk=@label").nth(1)).toHaveText("Apples");
	await expect(items.nth(1).locator("zk=@label").nth(1)).toHaveText("Salmon");
	await expect(items.nth(2).locator("zk=@label").nth(1)).toHaveText("Shrimp");
	await expect(items.nth(3).locator("zk=@label").nth(1)).toHaveText("Asparagus");
	await expect(items.nth(4).locator("zk=@label").nth(1)).toHaveText("Beets");

	await items.nth(4).click();
	await expect(l1).toHaveText("Beets");

	await sel1.click();
	await expect(l1).toHaveText("Apples");

	await sel2.click();
	await expect(l1).toHaveText("Salmon");
});
