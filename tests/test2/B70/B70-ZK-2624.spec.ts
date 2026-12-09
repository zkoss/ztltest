import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2624Test.scala.
test("B70-ZK-2624", async ({ page }) => {
	await runZTL();
	await expect(page.locator("zk=.z-paging")).toHaveCount(3);
});
