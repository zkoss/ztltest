import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1278Test.scala.
test("B65-ZK-1278", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-treerow:contains(A)").locator("zkn=icon").click(); // "A"'s open icon
	await expect(page.locator("zk=.z-treerow:contains(A0)")).toBeVisible(); // "A"'s children have arrived
	await page.locator("zk=.z-treerow:contains(B)").locator("zkn=icon").click(); // "B"'s open icon
	await expect(getZKLog()).toContain("Arg0: B, Arg1: 2"); // "B"'s log lines have arrived
	const log = page.locator("zk=#zk_log");
	await expect
		.poll(async () => (await measure(log, "scrollTop")) <= (await measure(log, "height")), {
			message: "the log textbox should not appear the scrollbar",
		})
		.toBe(true);
});
