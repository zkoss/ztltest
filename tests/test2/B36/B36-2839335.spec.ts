import { expect, test } from "@ztl";
declare const zk: any;

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2839335Test.scala.
test("B36-2839335", async ({ page }) => {
	await runZTL();
	const timebox = page.locator("zk=@timebox");
	const inp = timebox.locator("zkn=real"); // its input
	await inp.click();
	await evaluateWidget(timebox, (w) => zk(w.$n("real")).setSelectionRange(0, 0));
	const old = await inp.inputValue();
	await inp.pressSequentially("A");
	await inp.pressSequentially("X");
	await expect(inp).toHaveValue(old);
});
