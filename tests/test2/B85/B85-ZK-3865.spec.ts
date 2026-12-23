import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3865Test.scala.
test("B85-ZK-3865", async ({ page }) => {
	await runZTL();
	const outers = page.locator("zk=.outer");
	// 0
	let outer = outers.nth(0);
	let inner = outer.locator("zk=.inner");
	let widthToMinus = parseInt(await css(inner, "margin-left")) + parseInt(await css(inner, "margin-right"));
	await expect(measure(inner, "outerWidth")).toBe((await measure(outer, "innerWidth")) - widthToMinus);

	// 1
	outer = outers.nth(1);
	inner = outer.locator("zk=.inner");
	widthToMinus = parseInt(await css(inner, "margin-left")) + parseInt(await css(inner, "margin-right"));
	await expect(measure(inner, "outerWidth")).toBe((await measure(outer, "innerWidth")) - widthToMinus);

	// 2
	outer = outers.nth(2);
	inner = outer.locator("zk=.inner");
	let heightToMinus = parseInt(await css(inner, "margin-top")) + parseInt(await css(inner, "margin-bottom"));
	await expect(measure(inner, "outerHeight")).toBe((await measure(outer, "innerHeight")) - heightToMinus);

	// 3
	outer = outers.nth(3);
	inner = outer.locator("zk=.inner");
	heightToMinus = parseInt(await css(inner, "margin-top")) + parseInt(await css(inner, "margin-bottom"));
	await expect(measure(inner, "outerHeight")).toBe((await measure(outer, "innerHeight")) - heightToMinus);

	// 4
	outer = outers.nth(4);
	inner = outer.locator("zk=.inner");
	widthToMinus = parseInt(await css(inner, "margin-left")) + parseInt(await css(inner, "margin-right"));
	heightToMinus = parseInt(await css(inner, "margin-top")) + parseInt(await css(inner, "margin-bottom"));
	await expect(measure(inner, "width")).toBe((await measure(outer, "width")) - widthToMinus);
	await expect(measure(inner, "outerHeight")).toBe((await measure(outer, "innerHeight")) - heightToMinus);
});
