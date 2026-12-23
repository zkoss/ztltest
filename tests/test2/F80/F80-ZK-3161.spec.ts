import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F80/F80_ZK_3161Test.scala.
test("F80-ZK-3161", async ({ page }) => {
	await runZTL();
	await expect(prop(page.locator("zk=.z-west-collapsed"), "title")).toBe("west title");
	await expect(prop(page.locator("zk=.z-north-collapsed"), "title")).toBe("");
});
