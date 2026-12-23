import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3693Test.scala.
test("B85-ZK-3693", async ({ page }) => {
	await runZTL();
	const scrollDownAndClick = async (listboxSelector: string, gridSelector: string) => {
		const listbox = page.locator(`zk=${listboxSelector}`);
		const grid = page.locator(`zk=${gridSelector}`);
		await verScroll(listbox, 100);
		await verScroll(grid, 100);
		const rows = grid.locator("zk=.z-row");
		await listbox.locator("zk=.z-listitem").last().click();
		await rows.last().click();
	};

	await scrollDownAndClick("$lb", "$gr");
	const lowerListbox = page.locator("zk=$lb_m");
	const lowerGrid = page.locator("zk=$gr_m");
	await verScroll(lowerListbox, 50);
	await verScroll(lowerGrid, 50);
	await expect(lowerGrid.locator("zk=.z-row:contains(100)")).toBeVisible(); // its middle rows have arrived
	const buttons = page.locator("zk=@button");
	await buttons.nth(0).click(); // the lower listbox's renderAll()
	await buttons.nth(1).click(); // the lower grid's renderAll()
	await expect(lowerListbox.locator("zk=.z-listitem")).toHaveCount(200); // its items have arrived
	await expect(lowerGrid.locator("zk=.z-row")).toHaveCount(200); // its rows have arrived
	await scrollDownAndClick("$lb_m", "$gr_m");
});
