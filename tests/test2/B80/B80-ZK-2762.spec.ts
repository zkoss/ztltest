import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_2762Test.scala.
test("B80-ZK-2762", async ({ page }) => {
	await page.goto("test2/B80-ZK-2762.zhtml");
	await expect(prop(page.locator("zk=title"), "innerHTML")).toBe("someobject");
});
