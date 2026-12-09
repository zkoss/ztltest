import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3142509Test.scala.
test("B50-3142509", async ({ page }) => {
	await runZTL();
	await page.locator("zk=$btn").click();
	await expect(page.locator("zk=$list")).toHaveValue("item4");
});
