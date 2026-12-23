import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2656Test.scala.
test("B70-ZK-2656", async ({ page }) => {
	await runZTL();
	await expect(getZKLog()).not.toBe(""); // the page's log lines have arrived
	await expect(getZKLog()).not.toContain("undefined");
});
