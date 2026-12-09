import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2682Test.scala.
test("B70-ZK-2682", async ({ page }) => {
	await runZTL();
	// open to check items number
	const combobox = page.locator("zk=@combobox");
	await evaluateWidget(combobox, (w) => w.open()); // to show popu first so we can find comboitem in zkmax
	const comboitems = combobox.locator("zkn=pp").locator("zk=@comboitem"); // the items in its popup
	const gridRows = page.locator("zk=@grid:first").locator("zk=@row");
	const listboxItems = page.locator("zk=@listbox:first").locator("zk=@listitem");
	const gridPageRows = page.locator("zk=@grid:last").locator("zk=@row");
	const listboxPageItems = page.locator("zk=@listbox:last").locator("zk=@listitem");
	await expect(comboitems).toHaveCount(2);
	await expect(gridRows).toHaveCount(2);
	await expect(listboxItems).toHaveCount(2);
	await expect(gridPageRows).toHaveCount(1);
	await expect(listboxPageItems).toHaveCount(1);
	await page.locator("zk=@grid:last").locator("zk=.z-paging-next").click();
	await expect(gridPageRows).toContainText("Orange"); // the click's change has arrived
	await expect(gridPageRows).toHaveCount(1);
	// disabled: the listbox is on its last page already
	await page.locator("zk=@listbox:last").locator("zk=.z-paging-next").click({ force: true });
	await waitResponse(); // the check below must see the reply
	await expect(listboxPageItems).toHaveCount(1);
	// click to check selection sync
	await evaluateWidget(combobox, (w) => w.open()); // to show popu first so we can find comboitem in zkmax
	await waitResponse(); // the popup's slide-down leaves no mark when it ends, and an item click during it can be lost
	await comboitems.last().click();
	await expect(listboxItems.last()).toContainClass("z-listitem-selected");
	await expect(listboxPageItems.last()).toContainClass("z-listitem-selected");
	await evaluateWidget(combobox, (w) => w.open()); // to show popu first so we can find comboitem in zkmax
	await expect(comboitems.last()).toContainClass("z-comboitem-selected");
});
