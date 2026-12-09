import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F80/F80_ZK_1983Test.scala.
test("F80-ZK-1983", async ({ page }) => {
	await runZTL();
	const calendar = page.locator("zk=.z-calendar"); // the Calendar below the Datebox
	const calendarTitle = calendar.locator("zkn=title"); // its month and year
	let title = (await calendarTitle.textContent())!;
	const calendarToday = calendar.locator("zkn=today"); // its Today link
	const prev = calendar.locator("zkn=left"); // its previous-month arrow
	await prev.click();
	await expect(calendarTitle).not.toHaveText(title); // the slide to the previous month has finished
	await calendarToday.click();
	await expect(calendarTitle).toHaveText(title);

	await page.locator("zk=.z-datebox-button").click();
	const dcalendar = page.locator("zk=@calendar").first(); // the first Calendar once the Datebox's popup is open
	const dtitle = dcalendar.locator("zkn=title"); // its month and year
	const dtoday = dcalendar.locator("zkn=today"); // its Today link
	const dprev = dcalendar.locator("zkn=left"); // its previous-month arrow
	title = (await dtitle.textContent())!;
	await dprev.click();
	await expect(dtitle).not.toHaveText(title); // the slide to the previous month has finished
	await dtoday.click();
	await expect(dtitle).toHaveText(title);
});
