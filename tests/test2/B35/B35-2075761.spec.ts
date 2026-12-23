import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2075761Test.scala.
test("B35-2075761", async ({ page }) => {
	await runZTL();
	const split = page.locator("zk=.z-west").locator("zkn=split"); // the west region's splitter
	const center = page.locator("zk=.z-center");

	// Verify that the west splitter is not visible
	await expect(split, "The west splitter should not be visible").toBeHidden();

	// Record the width of the center zone to verify sizing
	const noSplitterWidth = await measure(center, "width");

	// Click the button to change the splitter
	await page.locator("zk=@button").click();

	// Verify that the west splitter is visible
	await expect(split, "The west splitter should be visible").toBeVisible();

	// Verify the sizing of the center zone. It should be thinner than previously
	await expect
		.poll(
			async () => {
				// Record the width of the center zone to verify sizing
				const withSplitterWidth = await measure(center, "width");
				return noSplitterWidth - withSplitterWidth;
			},
			{ message: "The width of the center zone should be smaller than without the splitter" },
		)
		.toBe(8);

	// Click again the button to change the splitter
	await page.locator("zk=@button").click();

	// Verify that the west splitter is not visible
	await expect(split, "The west splitter should not be visible").toBeHidden();
});
