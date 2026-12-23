import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_424Test.scala.
test("B50-ZK-424", async ({ page }) => {
	await runZTL();
	await expect(prop(page.locator("zk=$msg"), "innerHTML")).toBe("111");
});
