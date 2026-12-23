import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B96/B96_ZK_4912Test.scala.
test("B96-ZK-4912", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@select").selectOption({ index: 1 });
	await waitResponse(); // the check below must see the reply
	await expect(getZKLog()).toBe("");
});
