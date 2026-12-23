import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_3938Test.scala.
test("B86-ZK-3938", async ({ page }) => {
	await runZTL();
	const listheaders = page.locator("zk=@listheader");
	const listcells = page.locator("zk=@listcell");
	await page.evaluate(() => {
		document.body.style.setProperty("zoom", "125%");
	});
	await expectEqualWithin(measure(listheaders.nth(2), "offsetLeft"), measure(listcells.nth(2), "offsetLeft"), 1);
	await expectEqualWithin(measure(listheaders.nth(3), "offsetLeft"), measure(listcells.nth(3), "offsetLeft"), 1);
	await expectEqualWithin(measure(listheaders.nth(4), "offsetLeft"), measure(listcells.nth(4), "offsetLeft"), 1);
	await page.evaluate(() => {
		document.body.style.setProperty("zoom", "100%");
	});
});
