import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_2738Test.scala.
test("B80-ZK-2738", async ({ page }) => {
	await runZTL();
	const d1 = page.locator("zk=.z-div").nth(0); // the first line's Div
	const l1 = d1.locator("zk=.z-label");
	await expect(l1).toHaveCount(4);
	const d2 = page.locator("zk=.z-div").nth(1); // the Div inside it
	const l2 = d2.locator("zk=.z-label");
	await expect(l2).toHaveCount(4);
	for (let i = 0; i <= 3; i++) {
		await expectEqual(prop(l1.nth(i), "textContent"), prop(l2.nth(i), "textContent"));
	}
});
