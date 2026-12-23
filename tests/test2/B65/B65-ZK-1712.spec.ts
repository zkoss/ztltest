import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1712Test.scala.
test("B65-ZK-1712", async ({ page }) => {
	await runZTL(
		`<zk>
			Open the calendar, click next month arrow button, should see input value keep blank.
			<datebox width="150px" constraint="no future" />
		</zk>`,
	);
	const db = page.locator("zk=.z-datebox");
	await db.locator("zkn=btn").click(); // its drop-down button
	// its calendar's next-month arrow
	await db.locator("zkn=pp").locator("zk=.z-calendar").locator("zkn=right").click();
	await waitResponse(); // the check below must see the reply

	await expect(db.locator("zkn=real"), "should see input value keep blank.").toHaveValue(""); // its input
});
