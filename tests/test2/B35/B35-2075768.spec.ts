import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2075768Test.scala.
test("B35-2075768", async ({ page }) => {
	await runZTL();
	const west = page.locator("zk=.z-west");
	const noborder = page.locator("zk=.z-west-noborder");

	// Verify that the west zone has no border
	await expect(noborder, "The west zone should not have a border").toHaveCount(1);

	// Record the width and height values to verify right sizing
	const noBorderHeight = await prop(west, "offsetHeight");
	const noBorderWidth = await prop(west, "offsetWidth");

	// Click the button to change west zone border
	await page.locator("zk=@button").click();

	// Verify that the west zone border is visible
	await expect(noborder, "The west zone should have a border").toHaveCount(0);

	await expect(prop(west, "offsetHeight"), "The west zone should keep its height with a border").toBe(noBorderHeight);
	await expect(prop(west, "offsetWidth"), "The west zone should keep its width with a border").toBe(noBorderWidth);

	// Click again the button to change west zone border
	await page.locator("zk=@button").click();

	// Verify that the west zone has no border again
	await expect(noborder, "The west zone should not have a border").toHaveCount(1);
});
