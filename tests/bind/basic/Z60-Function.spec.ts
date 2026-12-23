import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_FunctionTest.scala.
test("Z60-Function", async ({ page }) => {
	await runZTL(`<include src="/bind/basic/function.zul"/>`);
	const l11 = page.locator("zk=$l11");
	const l12 = page.locator("zk=$l12");
	const l13 = page.locator("zk=$l13");
	const l14 = page.locator("zk=$l14");
	await expect(l11).toHaveText("foo");
	await expect(l12).toHaveText("foo");
	await expect(l13).toHaveText("foo:2bar");
	await expect(l14).toHaveText("foo:foo:b");
	await page.locator("zk=$cmd1").click();
	await expect(l11).toHaveText("foo0");
	await expect(l12).toHaveText("foo0");
	await expect(l13).toHaveText("foo:2bar");
	await expect(l14).toHaveText("foo0:foo0:b");
	await page.locator("zk=$cmd2").click();
	await expect(l11).toHaveText("foo1");
	await expect(l12).toHaveText("foo1");
	await expect(l13).toHaveText("foo1:2bar");
	await expect(l14).toHaveText("foo1:foo1:b");
	await page.locator("zk=$cmd3").click();
	await expect(l14).toHaveText("foo2:foo2:b"); // the click's change has arrived
	await expect(l11).toHaveText("foo1");
	await expect(l12).toHaveText("foo1");
	await expect(l13).toHaveText("foo1:2bar");
	await expect(l14).toHaveText("foo2:foo2:b");
});
