import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_MVP2MVVMTest.scala.
test("Z60-MVP2MVVM", async ({ page }) => {
	await runZTL(`<include src="/bind/basic/mvp2mvvm_mvp.zul"/>`);
	const textA = page.locator("zk=$textA");
	await expect(textA).toBeDisabled();
	await page.locator("zk=$outerToggle1").click();
	await expect(textA).toBeEnabled();
	await page.locator("zk=$outerToggle2").click();
	await expect(textA).toBeDisabled();
	await page.locator("zk=$innerToggle").click();
	await expect(textA).toBeEnabled();
});
