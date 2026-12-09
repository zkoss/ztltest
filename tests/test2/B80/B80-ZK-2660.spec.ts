import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_2660Test.scala.
test("B80-ZK-2660", async ({ page }) => {
	await runZTL();
	const header = page.locator("zk=.z-listheader").last(); // "Name"
	const btn = header.locator("zk=.z-icon-caret-down"); // its menu button
	await header.hover();
	await btn.click();
	await page.locator("zk=.z-menuitem-checked").first().locator("zk=.z-icon-check").click(); // "Id"'s check mark
	await page.locator("zk=.z-button").click();
	await expect(page.locator("zk=.z-notification-content")).toHaveText(
		"Column: Id, Visible:falseColumn: Code, Visible:trueColumn: Name, Visible:true",
	);
});
