import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3004412Test.scala.
ignoreBrowsers("ios,android");
test("B50-3004412", async ({ page }) => {
	await runZTL();
	const cb = page.locator("zk=$cb");
	const pp = cb.locator("zkn=pp"); // its popup
	const popup = page.locator("zk=$popup");

	await cb.locator("zkn=btn").click(); // its drop-down button
	await page.locator("zk=$cbi").hover();
	await expect(popup).toBeVisible();
	await expect
		.poll(async () => {
			const ppZindex = parseInt(await css(pp, "z-index"));
			const popipZindex = parseInt(await css(popup, "z-index"));
			return popipZindex > ppZindex;
		})
		.toBe(true);
});
