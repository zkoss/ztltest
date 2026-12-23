import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2448Test.scala.
test("B70-ZK-2448", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
	1. click the button
	2. you should see the listbox is filled without scroll bar
	</label>
			<button id="addListheaders" label="add list headers to cause JS error"/>
			<!-- whether "span" attribute is specified, hflex should work -->
			<listbox span="true" width="300px">
				<listhead fulfill="addListheaders.onClick">
					<listheader label="aaa" hflex="min"></listheader>
					<listheader label="bbb" hflex="min"></listheader>
					<listheader label="ccc" hflex="min"></listheader>
				</listhead>
				<listitem>
					<listcell>Long Content</listcell>
					<listcell>Shorter</listcell>
					<listcell>tiny</listcell>
				</listitem>
			</listbox>
		</zk>`,
	);
	await page.locator("zk=.z-button").click();
	await expect(page.locator("zk=@listheader")).toHaveCount(3); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
