import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_SelectorParamTest.scala.
test("Z60-SelectorParam", async ({ page }) => {
	await runZTL(`<include src="/bind/basic/selectorparam.zul"/>`);
	const l11 = page.locator("zk=$l11");
	const l12 = page.locator("zk=$l12");
	const l13 = page.locator("zk=$l13");
	const l14 = page.locator("zk=$l14");
	const cmd2 = page.locator("zk=$cmd2");
	await expect(l11).toHaveText("Init 0");
	await expect(l12).toHaveText("Init 1");
	await expect(l13).toHaveText("Init 2");
	await expect(l14).toHaveText("Init 3:4");
	await page.locator("zk=$cmd1").click();
	await expect(l11).toHaveText("Command 0");
	await expect(l12).toHaveText("Command 1");
	await expect(l13).toHaveText("Command 2:3");
	await expect(l14).toHaveText("Command 3");
	await cmd2.click();
	await expect(cmd2).toHaveText("size 0");
});
