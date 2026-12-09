import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_523Test.scala.
test("F60-ZK-523", async ({ page }) => {
	await runZTL();
	await expect(page.locator("zk=.z-listbox:contains(ZK Spring)"), "The listbox should displayed well").toHaveCount(1);
});
