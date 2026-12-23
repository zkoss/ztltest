import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3975Test.scala.
test("B85-ZK-3975", async ({ page }) => {
	await runZTL();
	const listbox = page.locator("zk=@listbox");
	await verScroll(listbox, 1);
	await page.locator("zk=.z-listgroup-icon-open").nth(2).click(); // Group 3's open icon
	await expect(page.locator("zk=@listitem:contains(2.1)")).toBeHidden(); // the click's change has arrived
	const lastListgroup = page.locator("zk=.z-listgroup").nth(2);
	const listboxBottom = (await measure(listbox, "height")) + (await measure(listbox, "offsetTop"));
	const lastListgroupBottom = (await measure(lastListgroup, "offsetTop")) + (await measure(lastListgroup, "height"));
	await expectEqualWithin(listboxBottom, lastListgroupBottom, 1);
});
