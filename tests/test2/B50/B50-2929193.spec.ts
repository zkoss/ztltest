import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2929193Test.scala.
test("B50-2929193", async ({ page }) => {
	await runZTL();
	const db = page.locator("zk=$db");
	const pp = db.locator("zkn=pp"); // its popup
	await db.locator("zkn=btn").click(); // its drop-down button
	await pp.locator("zk=.z-calendar-weekday").nth(10).click();
	await expect(prop(pp, "style.display"), "The Calendar should close").toBe("none");
});
