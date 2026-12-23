import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2820552Test.scala.
test("B36-2820552", async ({ page }) => {
	await runZTL();
	await expect(page.locator("zk=@window")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
