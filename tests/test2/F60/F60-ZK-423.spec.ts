import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_423Test.scala.
// Not ignored on Safari: the ignore gave no reason, and the test passes there.
test("F60-ZK-423", async ({ page }) => {
	await runZTL();
	const tbxOne = page.locator("zk=$tbxOne");
	const lbxA = page.locator("zk=$lbx").locator("zkn=a"); // the Listbox's keyboard focus anchor
	const treeA = page.locator("zk=$tree").locator("zkn=a"); // the Tree's keyboard focus anchor

	await tbxOne.click();

	await tbxOne.press("Tab");
	await lbxA.press("ArrowDown");

	await expect(page.locator("zk=$tbxTwo"), "First listitem should be selected").toHaveValue(/true/);

	await lbxA.press("Tab");
	await treeA.press("ArrowDown");

	await expect(tbxOne, "First listitem should be selected").toHaveValue(/true/);
});
