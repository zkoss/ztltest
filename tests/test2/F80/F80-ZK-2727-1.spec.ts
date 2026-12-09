import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F80/F80_ZK_2727_1Test.scala.
ignoreBrowsers("desktop");
ignoreBrowsers("ios", "the Scrollview listens only for touch, and Playwright can't drag a finger");
test("F80-ZK-2727-1", async ({ page }) => {
	await runZTL(`<include src="/test2/F80-ZK-2727.zul"/>`);
	const sv = page.locator("zk=@scrollview");
	const windows = page.locator("zk=@window");

	let count = await windows.count();
	for (let times = 0; times < 10; times++) {
		await dragAndDrop(sv, { x: -200, y: 0 });
	}
	await expect.poll(() => windows.count()).toBeGreaterThan(count);

	await page.locator("zk=.z-button").click();
	await waitResponse(); // its reply makes the Scrollview vertical, which the drags below need
	count = await windows.count();
	for (let times = 0; times < 10; times++) {
		await dragAndDrop(sv, { x: 0, y: -200 });
	}
	await expect.poll(() => windows.count()).toBeGreaterThan(count);
});
