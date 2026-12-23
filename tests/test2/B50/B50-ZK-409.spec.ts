import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_409Test.scala.
test("B50-ZK-409", async ({ page }) => {
	await runZTL();
	const btn = page.locator("zk=$btn");

	await btn.click();
	await page.locator("zk=.z-window-highlighted").locator("zkn=close").click(); // the Messagebox's close icon
	await btn.click();
	await expect(page.locator("zk=.z-messagebox-window")).toBeVisible(); // the click's change has arrived

	// for exception alert
	await expect(page.locator("zk=.z-window-modal"), "should not have modal window for exception").toHaveCount(0);
	// for js error
	await expect(page.locator("zk=.z-error"), "should not have any js error").toHaveCount(0);
	await expect(
		page.locator("zk=.z-window-highlighted"),
		"only one highlighted window and contains expected message",
	).toHaveCount(1);
	await expect(page.locator("zk=.z-messagebox-window").locator("zk=.z-label")).toContainText(
		"Question is pressed. Are you sure?",
	);
});
