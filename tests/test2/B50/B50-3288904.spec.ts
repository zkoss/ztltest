import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3288904Test.scala.
test("B50-3288904", async ({ page }) => {
	await runZTL();
	const inp = page.locator("zk=@datebox").locator("zkn=real"); // its input
	await inp.focus();
	await caretToLineEnd(inp);
	await inp.pressSequentially("000");
	await blurField(inp);
	await expect(inp).toHaveValue(/200000/);
	await expect(inp).not.toHaveValue(/undefined/);
});
