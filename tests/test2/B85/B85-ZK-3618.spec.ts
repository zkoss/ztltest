import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3618Test.scala.
test("B85-ZK-3618", async ({ page }) => {
	await runZTL();
	const img = page.locator("zk=.z-image");
	await img.click();
	await expect(img).toHaveCount(0);
});
