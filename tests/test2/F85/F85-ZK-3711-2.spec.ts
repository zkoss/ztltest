import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F85/F85_ZK_3711_2Test.scala.
test("F85-ZK-3711-2", async ({ page }) => {
	await runZTL();
	const btns = page.locator("zk=@button"); // "Add History", "Replace History"
	const log = getZKLog();
	await btns.nth(0).click(); // push 1
	await btns.nth(0).click(); // push 2
	await btns.nth(1).click(); // replace 3
	await expect(page).toHaveURL(/\?p3$/); // the click's change has arrived

	await page.goBack();
	await expect(log, "It should be f1=1.").toContain('{"f1":1,');

	await page.goForward();
	await expect(log, "It should be f1=3.").toContain('{"f1":3,');
});
