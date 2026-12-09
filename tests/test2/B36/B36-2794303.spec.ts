import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2794303Test.scala.
test("B36-2794303", async ({ page }) => {
	await runZTL();
	await expect(page.locator("zk=@panel").locator("zk=i")).toHaveCount(4);
});
