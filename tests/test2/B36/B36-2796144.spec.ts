import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2796144Test.scala.
test("B36-2796144", async ({ page }) => {
	await runZTL();
	const returnDate = page.locator("zk=$returnDate");
	const inp = returnDate.locator("zkn=real"); // its input
	const timeInput = page.locator("zk=@timebox").locator("zk=input"); // the Timebox in the popup
	await inp.focus();
	await returnDate.locator("zkn=btn").click(); // its drop-down button
	await expect(timeInput).toBeVisible(); // the popup has opened
	const time = await timeInput.inputValue();
	await page.locator("zk=td.z-calendar-selected").click();
	await inp.press("Tab");
	await expect(page.locator("zk=$dateValue2")).toContainText(time);
});
