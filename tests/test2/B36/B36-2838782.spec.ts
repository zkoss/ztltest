import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2838782Test.scala.
test("B36-2838782", async ({ page }) => {
	await runZTL();
	const tree = page.locator("zk=$tree");
	const firstRow = page.locator("zk=@treerow:eq(0)"); // item 1's row
	const secondRow = page.locator("zk=@treerow:eq(1)"); // the row below it
	const focusAnchor = tree.locator("zk=.z-focus-a"); // the Tree's keyboard focus anchor
	const row7 = page.locator("zk=@treecell:contains(7)").first().locator("xpath=.."); // item 7's row
	await page.locator("zk=@treecell:contains(3)").first().click(); // item 3's cell
	await firstRow.locator("zkn=icon").click(); // its open icon
	await expect(secondRow).toHaveText("2"); // the click's change has arrived
	await firstRow.locator("zkn=icon").click();
	await expect(secondRow).toHaveText("3"); // the click's change has arrived
	await focusAnchor.press("ArrowDown");
	await waitResponse(); // the next key must come after its reply: the Tree ignores keys while a request is pending
	await focusAnchor.press("ArrowDown");
	await waitResponse(); // the next key must come after its reply: the Tree ignores keys while a request is pending
	await focusAnchor.press("ArrowUp");
	await expect(row7).toContainClass("z-treerow-selected");
});
