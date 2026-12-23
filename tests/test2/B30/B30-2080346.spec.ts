import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2080346Test.scala.
test("B30-2080346", async ({ page }) => {
	await runZTL();
	const inp = page.locator("zk=@combobox").locator("zkn=real"); // its input
	await inp.focus();
	await inp.pressSequentially("a");
	await inp.press("Enter");
	await expect(page.locator("zk=$copy")).toHaveValue("aa");
});
