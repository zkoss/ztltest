import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3168509Test.scala.
test("B50-3168509", async ({ page }) => {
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
	const btn = page.locator("zk=$db").locator("zkn=btn"); // its drop-down button
	// the day after the selected one
	const nextDay = page.locator("zk=.z-calendar-selected").locator("xpath=following-sibling::*[1]");
	const real = page.locator("zk=.z-datebox").locator("zkn=real"); // its input
	await btn.click();
	await nextDay.click();
	await expect(real).toHaveValue("01/01/2001");
	await btn.click();
	await nextDay.click();
	await expect(real).toHaveValue("01/02/2001");
});
