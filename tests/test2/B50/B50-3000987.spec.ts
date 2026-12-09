import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3000987Test.scala.
test("B50-3000987", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=@option:eq(2)")).toHaveText("D");
});
