import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1925Test.scala.
test("B65-ZK-1925", async ({ page }) => {
	await runZTL();
	for (let index = 0; index <= 1; index++) {
		await expectEqual(
			measure(page.locator("zk=.z-div:contains(inline)").nth(index), "height"),
			measure(page.locator("zk=.z-div:contains(sclass)").nth(index), "height"),
			"The Red div should have the same height, as the green divs next to them",
		);
	}
});
