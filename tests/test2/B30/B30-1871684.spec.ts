import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1871684Test.scala.
test("B30-1871684", async ({ page }) => {
	await runZTL();
	const button = page.locator("zk=@button");
	const treerow = page.locator("zk=@treerow").first(); // the row "Make me invisible by click try"

	await button.click();
	await expect(treerow).toBeHidden();

	await button.click();
	await expect(treerow).toBeVisible();
});
