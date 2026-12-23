import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2939118Test.scala.
test("B50-2939118", async ({ page }) => {
	await runZTL();
	await page.locator("zk=$btn").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
