import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1315Test.scala.
test("B65-ZK-1315", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				1. Hide 'Title' column by menupopup.<separator/>
				2. Click 'Publisher' column to sort.<separator/>
				3. Show 'Title' column by menupopup. 'Title' column should show correctly.<separator/>
			</div>
			<grid sizedByContent="true">
				<auxhead>
					<auxheader colspan="4" label="Grid"/>
				</auxhead>
				<columns menupopup="auto">
					<column label="Author" sort="auto"/>
					<column label="Title" sort="auto"/>
					<column label="Publisher" sort="auto"/>
					<column label="Hardcover" sort="auto"/>
				</columns>
				<rows>
					<row>
						<label value="Philip Hensher"/>
						<label value="The Northern Clemency"/>
						<label value="Knopf (October 30, 2008)"/>
						<label value="608 pages"/>
					</row>
					<row>
						<label value="Philip Hensher"/>
						<label value="The Fit"/>
						<label value="HarperPerennial (April 4, 2005)"/>
						<label value="240 pages"/>
					</row>
				</rows>
			</grid>
			<listbox sizedByContent="true">
				<auxhead>
					<auxheader colspan="4" label="Listbox"/>
				</auxhead>
				<listhead menupopup="auto">
					<listheader label="Author" sort="auto"/>
					<listheader label="Title" sort="auto"/>
					<listheader label="Publisher" sort="auto"/>
					<listheader label="Hardcover" sort="auto"/>
				</listhead>
				<listitem>
					<listcell label="Philip Hensher"/>
					<listcell label="The Northern Clemency"/>
					<listcell label="Knopf (October 30, 2008)"/>
					<listcell label="608 pages"/>
				</listitem>
				<listitem>
					<listcell label="Philip Hensher"/>
					<listcell label="The Fit"/>
					<listcell label="HarperPerennial (April 4, 2005)"/>
					<listcell label="240 pages"/>
				</listitem>
			</listbox>
		</zk>`,
	);
	const column = page.locator("zk=.z-column").first(); // the Grid's Author column
	await column.hover();

	const menupopupLink = column.locator("zkn=btn"); // its menu button
	await menupopupLink.click();

	// the first "Title" item of the two column menus
	const titleDisplay = page.locator("zk=.z-menuitem:contains(Title):eq(0)");
	await titleDisplay.click();
	await waitResponse(); // the check below must see the column hidden

	// the Title column's header: 0 px wide while hidden, so it counts as visible while displayed
	const titleColumn = page.locator("zk=.z-column:contains(Title):eq(0)");
	await expect(titleColumn, "Hide 'Title' column by menupopup.").not.toHaveCSS("display", "none");

	const publisher = page.locator("zk=.z-column:contains(Publisher):eq(0)");
	const sortIcon = publisher.locator("zkn=sort-icon"); // its sort arrow
	await publisher.click();
	await expect(sortIcon, "Click 'Publisher' column to sort.").toHaveClass(/up/);

	await column.hover();
	await menupopupLink.click();
	await titleDisplay.click();
	await waitResponse(); // the check below must see the column shown
	await expect(titleColumn, "Show 'Title' column by menupopup.").not.toHaveCSS("display", "none");
});
