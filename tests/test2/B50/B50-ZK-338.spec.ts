import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_338Test.scala.
ignoreBrowsers("ff");
test("B50-ZK-338", async ({ page }) => {
	await runZTL();
	const timeboxInput = page.locator("zk=.z-timebox-input");
	const log = getZKLog();
	await page.locator("zk=.z-timebox-up").click();
	await page.locator("zk=@label").first().click(); // "IE, Chrome, Safari Only."
	await page.locator("zk=$log").click();
	const origin = await log;
	await closeZKLog();

	await timeboxInput.dblclick({ position: { x: 3, y: 3 } });

	for (let i = 0; i <= 2; i++) {
		await timeboxInput.press("ArrowRight");
	}
	await timeboxInput.press("ArrowUp");
	await timeboxInput.press("ArrowDown");
	await timeboxInput.press("ArrowDown");
	await blurField(timeboxInput);
	await page.locator("zk=$log").click();
	await expect(log).toBe(origin);
});
