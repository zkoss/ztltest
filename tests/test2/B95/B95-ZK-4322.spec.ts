import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B95/B95_ZK_4322Test.scala.
ignoreBrowsers("chrome,ff,edge,ios,android");
test("B95-ZK-4322", async ({ page }) => {
	await runZTL();
	const lb1 = page.locator("zk=@listbox:eq(0)");
	const lb2 = page.locator("zk=@listbox:eq(1)");
	const width1 = await measure(lb1.locator("zk=.z-listbox-body"), "height");
	const width2 = await measure(lb1.locator("zk=.z-listbox-body"), "height");
	for (let i = 0; i <= 2; i++) {
		await page.locator(`zk=@button:eq(${i})`).click();
		await expect(measure(lb1.locator("zk=.z-listbox-body"), "height")).toBe(width1);
		await expect(measure(lb2.locator("zk=.z-listbox-body"), "height")).toBe(width2);
	}
});
