import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2709Test.scala.
test("B70-ZK-2709", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-datebox-button").click();
	const timebox = page.locator("zk=@timebox input"); // the Timebox in the popup
	await timebox.click();
	for (let i = 0; i < 8; i++) await timebox.press("ArrowLeft");
	await timebox.pressSequentially("11");
	await timebox.press("Enter");

	// only compare hour
	await expect(page.locator("zk=.z-datebox-input")).toHaveValue(/11/);
});
