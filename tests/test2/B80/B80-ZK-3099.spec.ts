import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3099Test.scala.
test("B80-ZK-3099", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button").nth(0).click(); // "Click and scroll down manually"
	const input = page.locator("zk=@textbox");
	const content = page.locator("zk=.z-window-content");
	const scrollTop = (await measure(input, "positionTop")) - 100;
	await content.hover();
	await page.mouse.wheel(0, scrollTop);
	await expect(input).toBeInViewport(); // the scroll has finished
	const errorbox = page.locator("zk=.z-errorbox");
	await expect
		.poll(async () => (await measure(errorbox, "offsetLeft")) < (await measure(input, "offsetLeft")))
		.toBe(true);
});
