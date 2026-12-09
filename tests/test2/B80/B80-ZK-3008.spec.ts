import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3008Test.scala.
test("B80-ZK-3008", async ({ page }) => {
	await runZTL();
	const cb = page.locator("zk=.z-combobox");
	const inp = cb.locator("zk=.z-combobox-input");
	await inp.pressSequentially("ge");
	await expect(inp).toHaveValue(/^Ge/); // the "ge" items have arrived and completed the field
	const pp = page.locator("zk=.z-combobox-popup");
	const otherItem = page.locator("zk=@comboitem").filter({ hasNotText: /^Ge/ }).first(); // an item not starting "Ge"
	let ppBottom = (await measure(pp, "outerHeight")) + (await measure(pp, "offsetTop"));
	await expectEqualWithin(measure(cb, "offsetTop"), ppBottom, 3);
	await inp.press("Backspace");
	await inp.press("Backspace");
	await expect(otherItem).toBeVisible(); // the "G" items have arrived
	ppBottom = (await measure(pp, "outerHeight")) + (await measure(pp, "offsetTop"));
	await expectEqualWithin(measure(cb, "offsetTop"), ppBottom, 3);
});
