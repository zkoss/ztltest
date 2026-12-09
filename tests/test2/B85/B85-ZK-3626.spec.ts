import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3626Test.scala.
test("B85-ZK-3626", async ({ page }) => {
	await runZTL();
	await page.evaluate(() => {
		document.body.style.setProperty("zoom", "1.5");
	});
	for (let i = 1; i <= 8; i++) {
		await page.locator("zk=.z-menubar-right").click();
		await page.locator("zk=.z-tabbox-right-scroll").click();
		await page.locator("zk=.z-tabbox-down-scroll").click();
		// the next clicks need the scrolls done: the menubar drops a click while its scroll (_runId) runs
		await expect(evaluateWidget(page.locator("zk=@menubar"), (w) => !!w._runId)).toBe(false);
	}
	await page.locator("zk=.z-button").click();
	await expect(getZKLog()).toBe("true,true,true");
	await page.evaluate(() => {
		document.body.style.setProperty("zoom", "1");
	});
});
