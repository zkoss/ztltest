import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2788618Test.scala.
test("B36-2788618", async ({ page }) => {
	await runZTL(
		`<zk>
			Please selet today, and then it should not appear a warning box.
			<datebox constraint="no future" id="db"/>
		</zk>`,
	);
	const db = page.locator("zk=$db");
	await db.locator("zkn=btn").click(); // its drop-down button
	await page.locator("zk=td.z-calendar-selected").click();
	await blurField(db.locator("zkn=real")); // its input
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(0);
});
