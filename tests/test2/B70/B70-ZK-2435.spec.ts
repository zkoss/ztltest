import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2435Test.scala.
test("B70-ZK-2435", async ({ page }) => {
	await runZTL();
	const btn = page.locator("zk=.z-bandbox-button");
	const input = page.locator("zk=input"); // the Bandbox's input
	await btn.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on a row during it can be lost
	const john = page.locator("zk=.z-listitem").first().locator("zk=.z-listcell").first(); // the "John" cell
	await john.click();
	// button can be focused and sendKey
	const a = page.locator("zk=@listbox").locator("zkn=a"); // the Listbox's keyboard focus anchor
	await a.focus();
	await a.press("Enter");
	await expect(input).toHaveValue("John");
	await btn.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on a row during it can be lost
	await john.click();
	await a.focus();
	await a.press("Escape");
	await expect(input).toHaveValue("");
});
