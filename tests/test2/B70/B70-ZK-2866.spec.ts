import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2866Test.scala.
test("B70-ZK-2866", async ({ page }) => {
	await runZTL();
	const clmn = page.locator("zk=.z-column");
	const ahd = page.locator("zk=.z-auxheader");
	const widthOf3 = async (first: number) =>
		(await measure(clmn.nth(first), "width")) +
		(await measure(clmn.nth(first + 1), "width")) +
		(await measure(clmn.nth(first + 2), "width"));
	for (let i = 1; i <= 11; i++) {
		await frozenScroll(page.locator("zk=@grid"), i);
		await expectEqualWithin(measure(ahd.nth(2), "width"), await widthOf3(0), 3); // Q1
		await expectEqualWithin(measure(ahd.nth(3), "width"), await widthOf3(3), 3); // Q2
		await expectEqualWithin(measure(ahd.nth(4), "width"), await widthOf3(6), 3); // Q3
		await expectEqualWithin(measure(ahd.nth(5), "width"), await widthOf3(9), 3); // Q4
	}
});
