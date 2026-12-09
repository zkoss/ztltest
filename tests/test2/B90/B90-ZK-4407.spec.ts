import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B90/B90_ZK_4407Test.scala.
// Not ignored on iOS: the ignore was for a test-tool problem.
ignoreBrowsers("ff");
test("B90-ZK-4407", async ({ page }) => {
	await runZTL();
	const html = page.locator("html");
	const scrollRestoration = () => page.evaluate(() => history.scrollRestoration);
	await page.mouse.wheel(0, -10000); // to the top
	await expect(measure(html, "scrollTop")).toBe(0); // the scroll has finished
	// The Coachmark sets "manual" only over "auto", and "auto" back after 1 s: a reload before then keeps "manual".
	await expect.poll(scrollRestoration).toBe("auto"); // the Coachmark's timer has finished
	await page.reload();
	await expect(measure(html, "scrollTop")).not.toBe(0);
	await expect.poll(scrollRestoration).toBe("auto"); // the Coachmark's timer has finished
	await page.locator("zk=@button").click();
	await expect(getZKLog()).toBe("history.scrollRestoration: auto");
});
