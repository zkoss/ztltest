import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2862Test.scala.
test("B70-ZK-2862", async ({ page }) => {
	await runZTL();
	const listbox = page.locator("zk=$lb").nth(0);
	await listbox.click();
	await listbox.selectOption({ index: 0 }); // its first option
	await expect(listbox).toHaveValue("fasfsaf");
});
