import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_380Test.scala.
test("B50-ZK-380", async ({ page }) => {
	await runZTL();
	const i1 = page.locator("zk=$i1");
	const i2 = page.locator("zk=$i2");
	const l1 = page.locator("zk=$l1");
	const l2 = page.locator("zk=$l2");
	await expect(prop(i1.locator("zkn=cm"), "style.visibility")).not.toBe("hidden"); // Item 1's checkmark
	await expect(prop(i2.locator("zkn=cm"), "style.visibility")).toBe("hidden"); // Item 2's checkmark
	await i1.click();
	await i2.click();
	await expect(l1).toHaveText("true");
	await expect(l2).toHaveText("false");
});
