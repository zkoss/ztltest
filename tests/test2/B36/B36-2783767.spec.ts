import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2783767Test.scala.
test("B36-2783767", async ({ page }) => {
	await runZTL();
	await expect(prop(page.locator("zk=@label:last"), "innerHTML")).toBe("false");
});
