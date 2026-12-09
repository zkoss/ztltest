import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1989387Test.scala.
test("B30-1989387", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=$c")).toHaveCount(0); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
	await expect(page.locator("zk=@window")).toHaveCount(0);
});
