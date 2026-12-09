import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2839Test.scala.
test("B70-ZK-2839", async ({ page }) => {
	await runZTL();
	const buttons = page.locator("zk=button"); // "global", "local"
	// click the global button twice
	await buttons.nth(0).click();
	await buttons.nth(0).click();
	// click the local button once
	await buttons.nth(1).click();
	// check for 3 messages in zk.log
	const log = getZKLog();
	await expect(log).toBe("hello from global f1()\nhello from global f1()\nhello from local f2()");
});
