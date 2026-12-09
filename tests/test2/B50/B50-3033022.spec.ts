import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3033022Test.scala.
test("B50-3033022", async ({ page }) => {
	await runZTL();
	const tabpanel1 = page.locator("zk=$tabpanel1");
	let hgh = await measure(tabpanel1, "outerHeight");
	const tabhgh = await measure(page.locator("zk=$tabpanel2"), "outerHeight");
	for (const tb of ["$tb2", "$tb3", "$tb4", "$tb5"]) {
		await page.locator(`zk=${tb}`).locator("zkn=cls").click(); // its close button
		await expect.poll(async () => (await measure(tabpanel1, "outerHeight")) - hgh).toBe(tabhgh);
		hgh = await measure(tabpanel1, "outerHeight");
	}
});
