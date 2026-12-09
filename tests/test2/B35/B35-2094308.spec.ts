import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2094308Test.scala.
test("B35-2094308", async ({ page }) => {
	await runZTL();
	// Set the top value
	await page.locator("zk=$top").pressSequentially("200");
	// Set the left value
	await page.locator("zk=$left").pressSequentially("300");
	// Click on save button
	await page.locator("zk=$save").click();
	await expect(page.locator("zk=$win2")).toHaveCSS("top", "200px"); // the click's change has arrived

	// Verify there is no javascript error
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
