import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1737660Test.scala.
test("B30-1737660", async ({ page }) => {
	await runZTL();
	for (let i = 0; i < 2; i++) { // 2 listbox
		const jqlb = page.locator("zk=@listbox").nth(i);
		const lhr = jqlb.locator("zk=@listhead").locator("zk=@listheader");
		const lc = jqlb.locator("zk=@listitem").locator("zk=@listcell");
		for (let j = 0; j <= 7; j++) { // 7 listhead/listcell
			await expect
				.poll(async () => (await measure(lhr.nth(i), "outerWidth")) - (await measure(lc.nth(i), "outerWidth")))
				.toBe(0);
		}
	}
});
