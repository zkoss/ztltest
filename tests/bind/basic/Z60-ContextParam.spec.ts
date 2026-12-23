import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_ContextParamTest.scala.
test("Z60-ContextParam", async ({ page }) => {
	await runZTL(`<include src="/bind/basic/contextparam.zul"/>`);
	const ids = ["l11", "l12", "l13", "l14", "l15", "l16", "l17", "l18", "l19", "l1a"];
	const checkLabels = async (values: string[]) => {
		for (const [i, value] of values.entries()) await expect(page.locator("zk=$" + ids[i])).toHaveText(value);
	};

	await checkLabels([
		"applicationScope-A",
		"sessionScope-A",
		"desktopScope-A",
		"spaceScope-A",
		"requestScope-A",
		"componentScope-B",
		"vbox1",
		"vbox1",
		"true",
		"true",
	]);
	await page.locator("zk=$cmd1").click();
	await expect(page.locator("zk=$l16")).toHaveText("componentScope-C"); // the click's change has arrived
	await checkLabels([
		"applicationScope-A",
		"sessionScope-A",
		"desktopScope-A",
		"spaceScope-A",
		"",
		"componentScope-C",
		"cmd1",
		"vbox1",
		"false",
		"false",
	]);
	await page.locator("zk=$cmd2").click();
	await checkLabels([
		"var2 by Desktop",
		"var1 by Desktop",
		"desktopScope-A",
		"spaceScope-Y",
		"",
		"componentScope-C",
		"cmd2",
		"vbox1",
		"false",
		"false",
	]);
	await page.locator("zk=$cmd3").click();
	await checkLabels([
		"applicationScope-A",
		"sessionScope-A",
		"desktopScope-A",
		"spaceScope-Y",
		"",
		"componentScope-C",
		"cmd3",
		"vbox1",
		"false",
		"false",
	]);
});
