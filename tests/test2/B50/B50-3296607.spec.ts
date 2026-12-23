import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3296607Test.scala.
test("B50-3296607", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(2);
	for (let i = 0; i < 6; i++) {
		await expect(page.locator(`zk=@row:eq(${i}) td.z-row-inner:eq(0)`)).toHaveText("O");
	}
});
