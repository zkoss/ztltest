import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/issue/Z60_B00847FormInitTest.scala.
test("Z60-B00847FormInit", async ({ page }) => {
	await runZTL(`<include src="/bind/issue/B00847FormInit.zul"/>`);

	const l1 = page.locator("zk=$l1");
	const l2 = page.locator("zk=$l2");

	const cmd1 = page.locator("zk=$cmd1");
	const cmd2 = page.locator("zk=$cmd2");

	await expect(l1).toHaveText("blue");
	await expect(l2).toHaveText("blue");

	await cmd1.click();
	await expect(l1).toHaveText("red");
	await expect(l2).toHaveText("blue");

	await cmd2.click();
	await expect(l1).toHaveText("yellow");
	await expect(l2).toHaveText("yellow");
});
