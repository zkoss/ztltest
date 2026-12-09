import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_898Test.scala.
test("B60-ZK-898", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button").click();
	// the Listbox's paging, then the Grid's
	for (let i = 0; i < 2; i++) {
		await expect(
			page.locator("zk=.z-paging").nth(i),
			"You should see paging disappeared with Listbox content",
		).toBeHidden();
	}
});
