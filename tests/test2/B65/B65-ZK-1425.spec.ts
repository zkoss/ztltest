import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1425Test.scala.
test("B65-ZK-1425", async ({ page }) => {
	await runZTL();
	const footer1 = page.locator("zk=@listfooter:eq(0)"); // "This is footer1"
	const ft1Width = await measure(footer1, "width");

	await page.locator("zk=@button").click();
	await expect(measure(footer1, "width")).toBeLessThan(ft1Width);
	await expect(footer1).toBeVisible();

	await page.locator("zk=@button").click();
	await expect(measure(footer1, "width")).toBe(ft1Width);
});
