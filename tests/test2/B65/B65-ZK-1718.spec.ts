import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1718Test.scala.
test("B65-ZK-1718", async ({ page }) => {
	await runZTL(
		`<zk>
			Open the calendar, should see the "dates" after 2013/4/20 are disabled.
			<zscript><![CDATA[
				import java.util.Calendar;
				import java.util.Date;
				Calendar cal = Calendar.getInstance();
				cal.set(2013, 3, 19);
				Date date = cal.getTime();
			]]></zscript>
			<datebox width="150px" value="\${date}" constraint="no empty, before 20130420" />
		</zk>`,
	);
	const db = page.locator("zk=.z-datebox:eq(0)");
	await db.locator("zkn=btn").click(); // its drop-down button

	for (let n = 21; n <= 30; n++) {
		await expect(
			page.locator("zk=.z-calendar-body td:contains(" + n + ")"),
			"should see the 2013/4/" + n + " after 2013/4/20 are disabled.",
		).toContainClass("z-calendar-disabled");
	}
});
