import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2932107Test.scala.
test("B50-2932107", async ({ page }) => {
	await runZTL(
		`<zk>
			Please select a drop down list, and than you should see the selected item still exists.
			<listbox id="listbox" mold="paging" width="500px">
				<auxhead>
					<auxheader colspan="1">
						<combobox id="insideHeaderCombobox" onSelect="loadItemsFromInside()">
							<comboitem label="Add 1 item" />
							<comboitem label="Add 2 items" />
							<comboitem label="Add 3 items" />
						</combobox>
					</auxheader>
				</auxhead>
				<listhead>
					<listheader label="Listheader"/>
				</listhead>
			</listbox>

			<zscript>
				<![CDATA[
					void loadItemsFromOutside() {
						for (int i = 0; i < outsideHeaderCombobox.getSelectedIndex()+1; i ++)
							listbox.appendChild(new Listitem("Element"));
					}

					void loadItemsFromInside() {
						for (int i = 0; i < insideHeaderCombobox.getSelectedIndex()+1; i ++)
							listbox.appendChild(new Listitem("Element"));
					}
				]]>
			</zscript>
		</zk>`,
	);
	const insideHeaderCombobox = page.locator("zk=$insideHeaderCombobox");
	const btn = insideHeaderCombobox.locator("zkn=btn"); // its drop-down button
	await btn.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await page.locator("zk=.z-comboitem:eq(0)").click();
	await expect(page.locator("zk=@listitem")).toHaveCount(1); // the select's change has arrived
	await btn.click();
	await expect(page.locator("zk=.z-comboitem-selected:contains(1)")).toHaveCount(1);
});
