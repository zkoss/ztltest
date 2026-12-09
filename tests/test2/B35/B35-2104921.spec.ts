import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2104921Test.scala.
test("B35-2104921", async ({ page }) => {
	await runZTL();
	const eastBtn = page.locator("zk=$e");
	const westBtn = page.locator("zk=$w");
	// Click on the east button
	await eastBtn.locator("zkn=btn").click(); // its collapse button
	await waitResponse(); // the collapse leaves no mark when it ends; the west's button ignores clicks until then
	// Click on the west button
	await westBtn.locator("zkn=btn").click(); // its collapse button

	// Click on the East bar
	await eastBtn.locator("zkn=colled").click(); // its collapsed bar
	await waitResponse(); // the slide leaves no mark when it ends; a click elsewhere closes the east only after it

	// Verify the css style of the east zone. If the style contains the display attribute setted to block, it is visible
	// the "East" region's outer box: 0 px high, so it counts as visible while displayed
	await expect(page.locator("zk=@east").nth(1), "The east zone should be visible").not.toHaveCSS("display", "none");

	// Click on the West bar
	await westBtn.locator("zkn=colled").click(); // its collapsed bar

	// Verify the css style of the east zone. If the style contains the display attribute setted to none,
	// it is not visible. So it is correct
	// the "East" region's box
	await expect(page.locator("zk=.z-east").nth(1), "The east zone should be collapsed").toBeHidden();
});
