import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F80/F80_ZK_2727Test.scala.
ignoreBrowsers("ios,android");
test("F80-ZK-2727", async ({ page }) => {
	await runZTL();
	const sv = page.locator("zk=@scrollview");
	const windows = page.locator("zk=@window");

	let count = await windows.count();
	await sv.hover();
	await page.mouse.wheel(10000, 0); // past the end
	await expect.poll(() => windows.count()).toBeGreaterThan(count);

	count = await windows.count();
	await page.locator("zk=.z-button").click();
	await waitResponse(); // its reply makes the Scrollview vertical, which the scroll below needs
	await sv.hover();
	await page.mouse.wheel(0, 10000); // past the end
	await expect.poll(() => windows.count()).toBeGreaterThan(count);
});
