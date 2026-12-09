import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2929688Test.scala.
test("B36-2929688", async ({ page }) => {
	await runZTL(
		`<window>
			<tabbox mold="accordion-lite">
				<tabs>
					<tab id="tab1" label="Tab 1"/>
					<tab id="tab2" label="Tab 2"/>
				</tabs>
				<tabpanels>
					<tabpanel>
						<label value="Test"/>
					</tabpanel>
					<tabpanel>
						<textbox id="tb" constraint="no empty"/>
					</tabpanel>
				</tabpanels>
			</tabbox>
			<button label="Check Me, then you should see a WrongValue exception!" onClick="click()"/>
			<zscript> void click() {
				try{ tb.getValue(); }
				catch(WrongValueException e)
				{ tab2.setSelected(true); throw e; } }
			</zscript>
		</window>`,
	);
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(1);
});
