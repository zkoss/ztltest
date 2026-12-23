import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B50_2923185Test.scala.
test("B50-2923185", async ({ page }) => {
	await runZTL(
		`<?page title="new page title" contentType="text/html;charset=UTF-8"?>
		<zk>
			1. Click the datebox button to open the Calendar
			<separator/>
			2. the textbox inside the Calendar popup should be the current hour and min (same with the datebox above). If not, it's error.
			<separator/>
			<datebox id="db" cols="20" locale="en_US" format="yyyy/MM/dd HH:mm" onCreate="self.value = new Date()"/>
		</zk>`,
	);
	const db = page.locator("zk=$db");
	await db.locator("zkn=btn").click(); // its drop-down button
	const timebox = db.locator("zkn=pp").locator("zk=.z-timebox"); // the Timebox in its popup
	await expect
		.poll(
			async () =>
				(await db.locator("zkn=real").inputValue()).includes(await timebox.locator("zkn=real").inputValue()),
			{ message: "the time in datebox should equalt to the time in child timebox" },
		)
		.toBe(true);
});
