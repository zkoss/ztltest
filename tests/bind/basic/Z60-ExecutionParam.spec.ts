import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_ExecutionParamTest.scala.
test("Z60-ExecutionParam", async ({ page }) => {
	await runZTL(`<include src="/bind/basic/executionparam.zul"/>`);
	const w1 = page.locator("zk=$w1");
	const w2 = page.locator("zk=$w2");
	await page.locator("zk=$btn1").click();
	await expect(w1.locator("zk=$l11")).toHaveText("foo");
	await expect(w1.locator("zk=$l12")).toHaveText("bar");
	await w1.locator("zk=$cmd1").click();
	await expect(w1.locator("zk=$l11")).toHaveText("");
	await expect(w1.locator("zk=$l12")).toHaveText("");
	await page.locator("zk=$btn2").click();
	await expect(w2.locator("zk=$l11")).toHaveText("abc");
	await expect(w2.locator("zk=$l12")).toHaveText("goo");
	await w2.locator("zk=$cmd1").click();
	await expect(w2.locator("zk=$l11")).toHaveText("");
	await expect(w2.locator("zk=$l12")).toHaveText("");
});
