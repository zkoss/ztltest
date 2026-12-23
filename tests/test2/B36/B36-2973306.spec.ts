import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2973306Test.scala.
ignoreBrowsers("android");
test("B36-2973306", async ({ page }) => {
	await runZTL();
	const detail = page.locator("zk=$detail");
	await detail.locator("zkn=icon").click(); // its open icon
	await expect(detail.locator("zkn=fake").locator(":scope > td")).toHaveCount(1); // the row it opens
});
