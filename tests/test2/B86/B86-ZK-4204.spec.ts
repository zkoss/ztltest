import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_4204Test.scala.
test("B86-ZK-4204", async ({ page }) => {
	await runZTL();
	// The browser can send the rmDesktop beacon after the reloaded page's request, so reload until it shows.
	await expect(async () => {
		await page.reload();
		expect(await page.locator("zk=$rmDesktopIndicator").textContent(), "rmDesktop not received.").not.toBe("");
	}).toPass({ timeout: 10_000 });
});
