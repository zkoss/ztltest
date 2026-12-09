import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_4011_treeTest.scala.
test("B86-ZK-4011-tree", async ({ page }) => {
	await runZTL();
	// the first row's cells in columns 1, 4 and 6
	const cell1 = page.locator("zk=@treecell:eq(0)");
	const cell4 = page.locator("zk=@treecell:eq(3)");
	const cell6 = page.locator("zk=@treecell:eq(5)");
	const aux3 = page.locator("zk=@auxheader:eq(2)"); // "Aux 3"
	// The width of column 1, 4, 6 and Aux 3 should be nearly 0
	await expectEqualWithin(0, prop(cell1, "clientWidth"), 1);
	await expectEqualWithin(0, prop(cell4, "clientWidth"), 1);
	await expectEqualWithin(0, prop(cell6, "clientWidth"), 1);
	await expectEqualWithin(0, prop(aux3, "clientWidth"), 1);

	await page.locator("zk=@button:contains(switch 1 visible)").click();
	await expect(prop(cell1, "clientWidth")).toBeGreaterThan(1);

	await page.locator("zk=@button:contains(switch 6 visible)").click();
	await expect(prop(cell6, "clientWidth")).toBeGreaterThan(1);
	await expect(prop(aux3, "clientWidth")).toBeGreaterThan(1);
});
