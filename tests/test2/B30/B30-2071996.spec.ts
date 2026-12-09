import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2071996Test.scala.
test("B30-2071996", async ({ page }) => {
	await runZTL(
		`<zk>
			Press next page twice to go to the last page
			Then, check if all listitem can be selected (by moving mouse over them and click upon it).
			<zscript>
				String[] data = new String[] {
					"Albert", "Bob", "Candy", "Elva", "Elva2", "Gaby", "Gavin", "Jason",
					"John", "Jean", "Janet", "Jamie", "Jessica", "Peter",
					"Rex", "Richard", "Sam", "Sidney", "Simon", "Sky", "Tony", "Vicky",
					"Winnie", "Wendy", "Zera", "Zenobia" };
				ListModel strset = new SimpleListModel(data);
			</zscript>
			<listbox id="search" model="&#36;{strset}" />
			<paging onCreate='search.setMold("paging");search.paginal=self;search.pageSize=10;' />
		</zk>`,
	);
	const next = page.locator("zk=@paging").locator("zk=.z-paging-next");
	await next.click();
	await next.click();
	await expect(page.locator("zk=@listitem:eq(0)")).toHaveText("Tony"); // the last page has arrived
	for (let i = 1; i < 6; i++) {
		const item = page.locator(`zk=@listitem:eq(${i})`);
		await item.click();
		await waitResponse(); // the check below must see the reply
		await expect(item).toContainClass("z-listitem-selected");
	}
});
