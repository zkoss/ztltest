import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3166873Test.scala.
test("B50-3166873", async ({ page }) => {
	await runZTL();
	const s1 = page.locator("zk=$s1");
	const s2 = page.locator("zk=$s2");
	const left = await measure(s1, "offsetLeft");
	const top = await measure(s2, "offsetTop");
	await dragdropTo(s1, { x: 3, y: 3 }, { x: 13, y: 3 });
	await dragdropTo(s2, { x: 3, y: 3 }, { x: 3, y: 13 });
	await expect(measure(s1, "offsetLeft")).not.toBe(left);
	await expect(measure(s2, "offsetTop")).not.toBe(top);
});
