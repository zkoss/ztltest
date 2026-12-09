import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3025674Test.scala.
test("B50-3025674", async ({ page }) => {
	await runZTL();
	await expect(page.locator("zk=$msg")).toHaveText("");
});
