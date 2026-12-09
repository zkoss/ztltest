import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3168509_1Test.scala.
test("B50-3168509-1", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click on the datebox button to open the Calendar.</li>
					<li>Select 1/1/2001. If you see a date value other than 01/01/2001, it's a bug.</li>
					<li>Refresh the page and select 1/2/2001. You should see 01/02/2001. Otherwise it's a bug.</li>
				</ol>
			]]></html>
			<datebox id="db" format="MM/dd/yyyy" text="12/31/2000" />
		</zk>`,
	);
	await page.locator("zk=$db").locator("zkn=btn").click(); // its drop-down button
	const calendar = page.locator("zk=.z-calendar"); // the calendar in the popup
	const right = calendar.locator("zkn=right"); // its next-month arrow
	await right.click();
	await expect(calendar.locator("zkn=title")).toContainText("2001"); // its title: the month slide has finished
	await page.locator("zk=.z-calendar-cell.z-calendar-weekday:contains(2):eq(0)").click();
	await expect(page.locator("zk=.z-datebox").locator("zkn=real")).toHaveValue("01/02/2001"); // its input
});
