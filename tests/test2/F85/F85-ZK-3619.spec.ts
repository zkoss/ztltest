import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F85/F85_ZK_3619Test.scala.
test("F85-ZK-3619", async ({ page }) => {
	await runZTL();
	const testDisabled = () =>
		expect(page.locator("zk=.z-calendar-cell:visible:not(.z-calendar-disabled)")).toHaveCount(0);
	const buttons = page.locator("zk=.z-button"); // "NO PAST", "NO FUTURE"

	await buttons.nth(0).click();
	await waitResponse(); // its reply redraws the calendar, which would lose a click made meanwhile

	for (let i = 0; i <= 1; i++) {
		await page.locator("zk=.z-calendar-left").click();
		await waitResponse(); // the month slide leaves no mark when it ends, and the arrow ignores a click until then
	}

	await testDisabled();

	await buttons.nth(1).click();
	await waitResponse(); // its reply redraws the calendar, which would lose a click made meanwhile

	for (let i = 0; i <= 3; i++) {
		await page.locator("zk=.z-calendar-right").click();
		await waitResponse(); // the month slide leaves no mark when it ends, and the arrow ignores a click until then
	}

	await testDisabled();
});
