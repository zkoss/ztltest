import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3897Test.scala.
test("B85-ZK-3897", async ({ page }) => {
	await runZTL();
	const testKeyboardSelectRange = async (expectMin: string, expectMax: string) => {
		const btn = page.locator("zk=@datebox a.z-datebox-button");
		const real = page.locator("zk=@datebox .z-datebox-input");
		await page.locator("zk=@button:contains(Near Min)").click();
		await expect(real).toHaveValue("1900/01/02 23:59:59"); // the click's change has arrived
		await btn.click();
		await real.click();
		await real.press("ArrowLeft");
		await real.press("ArrowLeft");
		await page.locator("zk=.z-calendar-selected").click();
		await expect(real).toHaveValue(expectMin);

		await page.locator("zk=@button:contains(Near Max)").click();
		await expect(real).toHaveValue("2099/12/30 00:00:00"); // the click's change has arrived
		await btn.click();
		await real.click();
		await real.press("ArrowRight");
		await real.press("ArrowRight");
		await page.locator("zk=.z-calendar-selected").click();
		await expect(real).toHaveValue(expectMax);
	};

	for (let i = 0; i <= 2; i++) {
		await page.locator("zk=@button:eq(" + i + ")").click();
		// 1899/12/31 23:59:59 and 2100/01/01 00:00:00 are not allowed
		await testKeyboardSelectRange("1900/01/01 23:59:59", "2099/12/31 00:00:00");
	}
});
