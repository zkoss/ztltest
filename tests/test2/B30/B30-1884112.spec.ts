import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1884112Test.scala.
test("B30-1884112", async ({ page }) => {
	await runZTL();
	// Get the first node
	await page.locator("zk=.z-treerow:contains(Group0)").locator("zkn=icon").click(); // Group0's open icon

	// Get the first cell of the open node
	await page.locator("zk=.z-treerow:contains(host-0)").locator("zkn=icon").click(); // host-0's open icon
	await expect(page.locator("zk=.z-label:contains(p-0_0)")).toBeVisible(); // host-0's children have arrived

	// Click on first button
	await page.locator("zk=.z-button").first().click(); // "add process icon at 0/0/3"
	const label = page.locator("zk=.z-label").nth(3); // the process the click adds
	await expect(label).toContainText("p1000_10000_"); // the click's change has arrived

	// Verify the new element
	await label.click();
	await expect(page.locator("zk=.z-label:contains(p1000_10000_)").first()).toBeAttached();

	// Remove 0/0/0
	// Click on second button. I search for .z-button because of a Selenium issue
	await page.locator("zk=.z-button").nth(1).click(); // "remove process icon at 0/0/0"

	// Verify deleted element
	await expect(page.locator("zk=.z-label:contains(p-0_0)")).toHaveCount(0);

	// Remove 0/0/0
	// Click on third button. I search for .z-button because of a Selenium issue
	await page.locator("zk=.z-button").nth(2).click(); // "update process icon at 0/0/0"

	// Verify the modified label
	await expect(page.locator("zk=.z-label:contains(AAAAA)")).toHaveCount(1);
});
