import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2903271Test.scala.
test("B50-2903271", async ({ page }) => {
	await runZTL(
		`<?page title="teste"?>
		<zk>
			<zscript>
				void close(tabClose, tabSelect) {
					tabClose.close();
					tabSelect.setSelected(true);
				}
			</zscript>
			<tabbox id="tabbox">
				<tabs>
					<tab label="Tab 1" closable="true" id="tab1" />
					<tab label="Tab 2" closable="true" id="tab2" />
					<tab label="Tab 3" closable="true" id="tab3" />
					<tab label="Tab 4" closable="true" id="tab4" />
					<tab label="Tab 5" closable="true" id="tab5"/>
				</tabs>
				<tabpanels>
					<tabpanel>
						Click <button label="close 1 and select 5" onClick="close(tab1, tab5)"/>
						and then tab 5 will be selected
						<separator/>
						<button label="select 3" onClick="tab3.setSelected(true)"/>
						<button label="change mold" onClick='tabbox.mold = "default".equals(tabbox.mold) ? "accordion":"default"'/>
					</tabpanel>
					<tabpanel>This is panel 2</tabpanel>
					<tabpanel>This is panel 3</tabpanel>
					<tabpanel>This is panel 4</tabpanel>
					<tabpanel>This is panel 5
						Click <button label="close 5 and select 2" onClick="close(tab5, tab2)"/>
						and tab2 will be selected
					</tabpanel>
				</tabpanels>
			</tabbox>
		</zk>`,
	);
	await page.locator('zk=@button[label="close 1 and select 5"]').click();
	await expect(page.locator("zk=$tab5")).toContainClass("z-tab-selected");
	await page.locator("zk=@button").first().click(); // "close 5 and select 2", the first button left
	await expect(page.locator("zk=$tab2")).toContainClass("z-tab-selected");
});
