import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_ScopeParamTest.scala.
test("Z60-ScopeParam", async ({ page }) => {
	await runZTL(`<include src="/bind/basic/scopeparam.zul"/>`);
	const checkLabels = async (values: string[]) => {
		for (const [i, value] of values.entries()) await expect(page.locator(`zk=$l1${i + 1}`)).toHaveText(value);
	};

	await checkLabels([
		"applicationScope-A",
		"sessionScope-A",
		"desktopScope-A",
		"spaceScopeScope-A",
		"requestScope-A",
		"B",
		"C",
		"E",
		"",
	]);
	await page.locator("zk=$cmd1").click();
	await expect(page.locator("zk=$l16")).toHaveText("F"); // the click's change has arrived
	await checkLabels([
		"applicationScope-A",
		"sessionScope-A",
		"desktopScope-A",
		"spaceScopeScope-A",
		"",
		"F",
		"C",
		"E",
		"G",
	]);
	await page.locator("zk=$cmd2").click();
	await checkLabels([
		"var2 by Desktop",
		"var1 by Desktop",
		"desktopScope-A",
		"spaceScopeScope-A",
		"",
		"F",
		"C",
		"E",
		"G",
	]);
	await page.locator("zk=$cmd3").click();
	await checkLabels([
		"applicationScope-A",
		"sessionScope-A",
		"desktopScope-A",
		"spaceScopeScope-A",
		"",
		"F",
		"C",
		"E",
		"G",
	]);
	await page.locator("zk=$cmd2").click();
	await checkLabels([
		"var2 by Desktop",
		"var1 by Desktop",
		"desktopScope-A",
		"spaceScopeScope-A",
		"",
		"F",
		"C",
		"E",
		"G",
	]);
});
