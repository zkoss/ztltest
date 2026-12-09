import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2779Test.scala.
test("B70-ZK-2779", async ({ page }) => {
	await runZTL();
	const msg_1 = "selection count after unchecked is 22";
	const msg_2 = msg_1 + "\nselection count after unchecked is 11";
	const msg_3 = msg_2 + "\nselection count after unchecked is 0";
	const msg_4 = msg_3 + "\nselection count after unchecked is 11";
	const log = getZKLog();
	await page.locator("zk=.z-treerow-checkbox:eq(0)").click();
	await expect(log).toBe(msg_1);
	await page.locator("zk=.z-treerow-checkbox:eq(1)").click();
	await expect(log).toBe(msg_2);
	await page.locator("zk=.z-treerow-checkbox:eq(2)").click();
	await expect(log).toBe(msg_3);
	await page.locator("zk=.z-treerow-checkbox:eq(2)").click();
	await expect(log).toBe(msg_4);
});
