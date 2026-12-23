import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_332Test.scala.
test("B50-ZK-332", async ({ page }) => {
	await runZTL();
	const tree = page.locator("zk=$tree");
	const tr = page.locator("zk=$tr");
	const open = tr.locator("zkn=open"); // its open icon
	const rows = tree.locator("zkn=rows").locator("zk=.z-treerow"); // the rows in its body

	await open.click();
	await expect(rows).toHaveCount(2);
	await open.click();
	await expect(prop(rows.nth(2), "style.display")).toBe("");
	await expect(prop(rows.nth(3), "style.display")).toBe("");
});
