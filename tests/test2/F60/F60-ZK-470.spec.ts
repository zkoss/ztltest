import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_470Test.scala.
test("F60-ZK-470", async ({ page }) => {
	await runZTL();
	const al = page.locator("zk=$al");
	const win1 = page.locator("zk=$win1");
	const win2 = page.locator("zk=$win2");
	const win3 = page.locator("zk=$win3");
	const win4 = page.locator("zk=$win4");
	const win5 = page.locator("zk=$win5");
	const win6 = page.locator("zk=$win6");
	const parentW = await measure(al, "width");
	const parentH = await measure(al, "height");
	const checkSize = (win: Locator, name: "outerWidth" | "outerHeight", size: number) =>
		expect
			.poll(async () => Math.abs((await measure(win, name)) - size), {
				message: "Ths window size should be " + size,
			})
			.toBeLessThan(2);
	await checkSize(win1, "outerWidth", parentW - 100);
	await checkSize(win1, "outerHeight", 200);
	await checkSize(win2, "outerWidth", parentW * 0.5);
	await checkSize(win2, "outerHeight", parentH - 200);
	for (const win of [win3, win4, win5, win6]) {
		await checkSize(win, "outerWidth", parentW * 0.25);
		await checkSize(win, "outerHeight", parentH * 0.2);
	}
});
