import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1842Test.scala.
test("B65-ZK-1842", async ({ page }) => {
	await runZTL();
	const open = page.locator("zk=.z-button:contains(Open)");
	await open.click();
	const listbox = page.locator("zk=.z-listbox");
	await expect(listbox).toBeVisible(); // the window has opened

	await verScroll(listbox, 100);
	await page.locator("zk=.z-listitem-checkbox:last").click();

	await page.locator("zk=.z-menuitem").locator("zkn=a").click(); // "Close me"'s link

	await open.click();

	const message = "You should see 'l' and 'a' item only.";
	await expect(page.locator("zk=.z-listitem"), message).toHaveCount(2);
	await expect(page.locator("zk=.z-listitem:contains(a)"), message).toHaveCount(1);
	await expect(page.locator("zk=.z-listitem:contains(l)"), message).toHaveCount(1);
});
