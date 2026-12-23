import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1914078Test.scala.
test("B30-1914078", async ({ page }) => {
	await runZTL();
	const btn = page.locator("zk=@button");
	const win = page.locator("zk=$win");
	const width = Math.trunc((await measure(page.locator("body"), "width")) / 2);
	const height = Math.trunc((await measure(page.locator("body"), "height")) / 2);
	for (let i = 0; i <= 2; i++) {
		await btn.click(); // show
		const left = measure(win, "offsetLeft");
		const top = measure(win, "offsetTop");
		await expect(top).toBeGreaterThan(100);
		await expect(top).toBeLessThan(height);
		await expect(left).toBeGreaterThan(100);
		await expect(left).toBeLessThan(width);
		await btn.click(); // hide
		await expect(win).toBeHidden(); // the click's change has arrived
	}
});
