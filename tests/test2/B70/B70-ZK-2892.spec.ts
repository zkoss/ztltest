import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2892Test.scala.
test("B70-ZK-2892", async ({ page }) => {
	await runZTL();
	const windows = page.locator("zk=@window");
	const w1 = windows.nth(0); // "placed on left by the grid element, without flex on grid"
	const w1pw = await measure(w1.locator("xpath=.."), "innerWidth");
	const w1w = await measure(w1, "outerWidth");
	const w1pl = await measure(w1, "positionLeft");
	const w1pt = await measure(w1, "positionTop");
	const w1zi = await prop(w1, "style.zIndex");

	const w2 = windows.nth(1); // "placed on left by the grid element with flex on grid"
	const w2pw = await measure(w2.locator("xpath=.."), "innerWidth");
	const w2w = await measure(w2, "outerWidth");
	const w2pl = await measure(w2, "positionLeft");
	const w2pt = await measure(w2, "positionTop");
	const w2zi = await prop(w2, "style.zIndex");
	const w3 = windows.nth(2); // "expected position"
	const w3pw = await measure(w3.locator("xpath=.."), "innerWidth");
	const w3w = await measure(w3, "outerWidth");
	const w3pl = await measure(w3, "positionLeft");
	const w3pt = await measure(w3, "positionTop");
	const w3zi = await prop(w3, "style.zIndex");
	expect(w2pt, "position top should be the same").toBe(w1pt);
	expect(w3pt, "position top should be the same").toBe(w2pt);
	expect(parseInt(w2zi)).toBe(parseInt(w1zi) + 1);
	expect(parseInt(w3zi)).toBe(parseInt(w2zi) + 1);
	await expectEqualWithin(w1pw - w1w, w1pl * 2, 3);
	await expectEqualWithin(w2pw - w2w, w2pl * 2, 3);
	await expectEqualWithin(w3pw - w3w, w3pl * 2, 3);
});
