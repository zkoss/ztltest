import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2086020Test.scala.
test("B30-2086020", async ({ page }) => {
	await runZTL();
	const inp = page.locator("zk=@combobox").locator("zkn=real"); // its input
	await inp.click();
	await inp.pressSequentially("aa");
	await blurField(inp);
	await inp.press("Enter");
	await expect(page.locator("zk=$copy")).toHaveValue("aa");
});
