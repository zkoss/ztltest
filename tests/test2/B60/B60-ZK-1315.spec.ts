import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1315Test.scala.
test("B60-ZK-1315", async ({ page }) => {
	await runZTL();
	const zcolumn = page.locator("zk=.z-column:contains(Author)");
	const zcolumnbtn = zcolumn.locator("zkn=btn"); // its menu button
	const zmenuitem = page.locator("zk=.z-menuitem:contains(Title)").locator("zkn=a"); // its link
	// the header's <col> that sizes the Title column
	const faker = page.locator("zk=.z-column:contains(Title)").locator("zkn=hdfaker");

	await zcolumn.hover();
	await zcolumnbtn.click();
	await zmenuitem.click();
	await expect(faker, "Hide 'Title' column by menupopup.").toHaveCSS("visibility", "collapse");

	const publisher = page.locator("zk=$col");
	const sortIcon = publisher.locator("zkn=sort-icon"); // its sort arrow
	await publisher.click();
	await expect(sortIcon, "Click 'Publisher' column to sort.").toHaveClass(/up/);

	await zcolumn.hover();
	await zcolumnbtn.click();
	await zmenuitem.click();
	await expect(faker, "Show 'Title' column by menupopup.").not.toHaveCSS("visibility", "collapse");
});
