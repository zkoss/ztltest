import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F85/F85_ZK_3538Test.scala.
// Not ignored on Firefox: the ignore was for a test-tool problem.
test("F85-ZK-3538", async ({ page }) => {
	await runZTL();
	const textbox = page.locator("zk=.z-textbox");
	await textbox.pressSequentially("ch");
	await expect(page.locator("zk=.z-treerow:contains(Wilma)")).toBeVisible(); // the reply has opened "The Flintstones"
	await expect(textbox).toBeFocused();
	await page.locator("zk=.z-tree-icon:eq(1)").click(); // the open icon of "The Simpons"
	await expect(getZKLog()).toBe("tree is on focus");
});
