import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2590Test.scala.
test("B70-ZK-2590", async ({ page }) => {
	await runZTL();
	const input = page.locator("zk=.z-combobox-input");
	await input.click();
	await input.pressSequentially("1");
	await expect(input).toHaveValue("1A");
});
