import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_4021Test.scala.
test("B86-ZK-4021", async ({ page }) => {
	await runZTL();
	await expect(getZKLog()).toBe("");
});
