import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1454Test.scala.
test("B65-ZK-1454", async ({ page }) => {
	await runZTL();
	for (const node of ["1", "3", "7", "15", "31", "63", "127", "255"])
		await page.locator(`zk=.z-treerow:contains(${node}):eq(0)`).locator("zkn=icon").click(); // the row's open icon

	const tabpanel = page.locator("zk=.z-tabpanel").first(); // Tab 1's panel
	await tabpanel.hover();
	// to 28 px from the top: each icon click has scrolled the panel to bring its icon into view
	await page.mouse.wheel(0, 28 - (await measure(tabpanel, "scrollTop")));
	await expect(measure(tabpanel, "scrollTop")).toBe(28); // the scroll has finished
	await page.locator("zk=.z-tab:contains(2)").click();
	await page.locator("zk=.z-tab:contains(1)").click();
	await expect(measure(tabpanel, "scrollTop"), "The scrollbar should be at the previous position").toBe(28);
});
