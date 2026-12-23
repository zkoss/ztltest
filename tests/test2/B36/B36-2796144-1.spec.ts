import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2796144_1Test.scala.
test("B36-2796144-1", async ({ page }) => {
	await page.goto("test2/B36-2796144.zul");
	const returnDate = page.locator("zk=$returnDate");
	const inp = returnDate.locator("zkn=real"); // its input
	const timeInp = page.locator("zk=@timebox").locator("zk=input"); // the Timebox in the popup
	await inp.focus();
	await returnDate.locator("zkn=btn").click(); // its drop-down button
	await timeInp.click();
	await timeInp.press("End");
	await timeInp.press("ArrowDown");
	const time = await timeInp.inputValue();
	await page.locator("zk=td.z-calendar-selected").click();
	await inp.press("Tab");
	await expect(page.locator("zk=$dateValue2")).toContainText(time);
});
