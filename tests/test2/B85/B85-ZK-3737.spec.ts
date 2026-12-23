import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3737Test.scala.
test("B85-ZK-3737", async ({ page }) => {
	await runZTL();
	for (let i = 0; i <= 1; i++) {
		const headerWidth = await measure(page.locator(`zk=.z-listheader:eq(${i})`), "outerWidth");
		await expectEqualWithin(headerWidth, measure(page.locator(`zk=.z-listcell:eq(${i})`), "outerWidth"), 1);
		await expectEqualWithin(headerWidth, measure(page.locator(`zk=.z-column:eq(${i})`), "outerWidth"), 1);
		await expectEqualWithin(headerWidth, measure(page.locator(`zk=.z-row-inner:eq(${i})`), "outerWidth"), 1);
		await expectEqualWithin(headerWidth, measure(page.locator(`zk=.z-treecol:eq(${i})`), "outerWidth"), 1);
		await expectEqualWithin(headerWidth, measure(page.locator(`zk=.z-treecell:eq(${i})`), "outerWidth"), 1);
	}
});
