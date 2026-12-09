import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_421Test.scala.
test("B50-ZK-421", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>1. Select an item, go to page 2.</div>
			<div>2. Select another item and go back to page 1. In the first Listbox you
				should see no item selected in the first page. For the second Listbox, the item
				shall remain selected unless the Library properties "checkmarkDeselectsOther" is true.</div>
			Multiple:
			<listbox id="lb1" mold="paging" multiple="true" onCreate="self.setPageSize(5)">
				<listitem label="\${each}" forEach="1,2,3,4,5,6,7,8,9,10" />
			</listbox>
			Multiple, Checkmark:
			<listbox id="lb2" mold="paging" multiple="true" checkmark="true" onCreate="self.setPageSize(5)">
				<listitem label="\${each}" forEach="1,2,3,4,5,6,7,8,9,10" />
			</listbox>
		</zk>`,
	);
	const lb1 = page.locator("zk=$lb1");
	const lb2 = page.locator("zk=$lb2");

	const testSelect = async (lb: Locator, keep: boolean) => {
		const rowItems = lb.locator("zkn=rows").locator("zk=.z-listitem"); // the items in its rows
		await rowItems.nth(2).click();
		await lb.locator("zk=.z-paging-next").click();
		await expect(rowItems.nth(2)).toHaveText("8"); // the click's change has arrived
		await rowItems.nth(2).click();
		await expect(lb.locator("zk=.z-listitem").nth(2)).toContainClass("z-listitem-selected");
		await lb.locator("zk=.z-paging-previous").click();
		await expect(rowItems.nth(2)).toHaveText("3"); // the click's change has arrived
		if (keep) {
			await expect(lb.locator("zk=.z-listitem").nth(2)).toContainClass("z-listitem-selected");
		} else {
			await expect(lb.locator("zk=.z-listitem").nth(2)).not.toContainClass("z-listitem-selected");
		}
	};

	await testSelect(lb1, false);
	await testSelect(lb2, true);
});
