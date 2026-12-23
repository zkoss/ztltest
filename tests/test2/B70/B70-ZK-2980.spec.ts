import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2980Test.scala.
test("B70-ZK-2980", async ({ page }) => {
	await runZTL();
	await page.locator("zk=button:contains(save)").click();

	await expect(page.locator("zk=button:contains(edit)").first()).toBeFocused();
});
