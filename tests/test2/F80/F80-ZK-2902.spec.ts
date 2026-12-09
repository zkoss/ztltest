import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F80/F80_ZK_2902Test.scala.
test("F80-ZK-2902", async ({ page }) => {
	await runZTL();
	const btn = page.locator("zk=@button");
	const li = page.locator("zk=.z-listcell-content");
	await btn.nth(0).click(); // "add 3 rows to 1"
	await expect(li.nth(4)).toHaveText("item3");
	await btn.nth(1).click(); // "add 4 rows to 1"
	await expect(li.nth(8)).toHaveText("item4");
	await btn.nth(2).click(); // "add 4 rows to 2"
	await expect(li.nth(14)).toHaveText("item4");
	await btn.nth(3).click(); // "add 5 rows to 2"
	await expect(li.nth(19)).toHaveText("item5");
	await btn.nth(4).click(); // "add 6 rows to 3"
	await expect(li.nth(27)).toHaveText("item6");
	await btn.nth(5).click(); // "add 7 rows to 3"
	await expect(li.nth(34)).toHaveText("item7");
});
