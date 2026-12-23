import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_620Test.scala.
test("B50-ZK-620", async ({ page }) => {
	await runZTL();
	const windows = page.locator("zk=@window");
	await page.locator("zk=$tab").click();
	await expect(windows.first()).toBeVisible(); // the Discovery panel has opened
	const areas = [page.locator("zk=@north"), page.locator("zk=@center")];
	for (let i = 0; i <= 1; i++) {
		const areaCave = areas[i].nth(0).locator("zkn=cave"); // the region's content area
		const areaHeight = await measure(areaCave, "outerHeight");
		const areaPaddings =
			parseInt(await css(areaCave, "padding-top")) + parseInt(await css(areaCave, "padding-bottom"));
		// the window's outer height with its margins
		const wh =
			(await measure(windows.nth(i), "outerHeight")) +
			parseInt(await css(windows.nth(i), "margin-top")) +
			parseInt(await css(windows.nth(i), "margin-bottom"));
		await expectEqualWithin(areaHeight - areaPaddings, wh, 2);
	}
});
