import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3946Test.scala.
test("B85-ZK-3946", async ({ page }) => {
	await runZTL();
	const log = getZKLog();
	const rows = page.locator("zk=@treerow");

	await page.locator("zk=@button:contains(add tree item):eq(0)").click();
	await waitResponse(); // the check below must see the reply
	await expect(log).toBe("");

	await page.locator("zk=@button:contains(add tree item):eq(1)").click();
	await waitResponse(); // the check below must see the reply
	await expect(log).toBe("");

	await page.locator("zk=@button:contains(open):eq(0)").click();
	await expect(page.locator("zk=@listbox")).toBeVisible();

	await page.locator("zk=@button:contains(open):eq(1)").click();
	await expect(page.locator("zk=@textbox")).toBeVisible();
});
