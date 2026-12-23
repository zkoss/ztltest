import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3013Test.scala.
test("B80-ZK-3013", async ({ page }) => {
	await runZTL();
	const cbs = page.locator("zk=@combobox");
	await expect(cbs).toHaveCount(2);
	const cb1 = cbs.nth(0); // the "dummyTemplate" row's Combobox
	await cb1.locator("zkn=btn").click(); // its drop-down button
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await page.locator("zk=.z-comboitem").nth(1).click(); // "bbb"
	await waitResponse(); // the check below must see the reply
	await expect(getZKLog()).toBe("");
	const cb2 = cbs.nth(1); // the "dummyRenderer" row's Combobox
	await cb2.locator("zkn=btn").click(); // its drop-down button
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await page.locator("zk=.z-comboitem").nth(1).click(); // "bbb"
	await waitResponse(); // the check below must see the reply
	await expect(getZKLog()).toBe("");
});
