import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3131173Test.scala.
test("B50-3131173", async ({ page }) => {
	await runZTL();
	const checkbox = page.locator("zk=.z-treerow-checkbox:eq(0)"); // Item 4's checkbox
	const cell = page.locator("zk=@treecell:eq(0)"); // Item 4's name cell
	for (let i = 1; i <= 7; i++) {
		await checkbox.click();
		await expect(cell).toContainText(`selected:${i % 2 == 1}`); // the click's change has arrived
	}
	await expect(cell).toContainText("Item 4: / selected:true");
	await checkbox.click();
	await expect(cell).toContainText("Item 4: / selected:false");
});
