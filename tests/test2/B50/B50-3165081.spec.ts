import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3165081Test.scala.
test("B50-3165081", async ({ page }) => {
	await runZTL();
	const s1 = page.locator("zk=$s1");
	const s2 = page.locator("zk=$s2");
	const s3 = page.locator("zk=$s3");
	const s4 = page.locator("zk=$s4");
	const s1l = await measure(s1, "positionLeft");
	const s2l = await measure(s2, "positionLeft");
	const s3t = await measure(s3, "positionTop");
	const s4t = await measure(s4, "positionTop");
	await dragdropTo(s1, { x: 0, y: 0 }, { x: 30, y: 0 });
	await dragdropTo(s2, { x: 0, y: 0 }, { x: 30, y: 0 });
	await dragdropTo(s3, { x: 0, y: 0 }, { x: 0, y: 30 });
	await dragdropTo(s4, { x: 0, y: 0 }, { x: 0, y: 30 });
	await expect(measure(s1, "positionLeft")).toBe(s1l);
	await expect(measure(s2, "positionLeft")).toBe(s2l);
	await expect(measure(s3, "positionTop")).toBe(s3t);
	await expect(measure(s4, "positionTop")).toBe(s4t);
});
