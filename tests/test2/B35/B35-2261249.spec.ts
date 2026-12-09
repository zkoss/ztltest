import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B35_2261249Test.scala.
test("B35-2261249", async ({ page }) => {
	await runZTL();
	const column = page.locator("zk=@column").first();
	const items = page.locator("zk=.z-menuitem:visible"); // the open column menu's items
	for (let j = 0; j < 3; j++) {
		await column.hover();
		await column.locator("zkn=btn").click();
		await items.nth(j).click();
		await waitResponse(); // the check after the loop must see each reply
	}
	await expect(page.locator("zk=.z-window-modal")).toHaveCount(0);
});
