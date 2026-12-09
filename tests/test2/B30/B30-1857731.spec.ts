import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1857731Test.scala.
test("B30-1857731", async ({ page }) => {
	await runZTL(
		`<window title="Listbox Bug">
			<toolbarbutton id="With Bug" label="Click Me! And no error msg!" onClick="openNewTab()"/>
			<tabbox>
				<tabs id="tbsMain">
					<tab label="tab1"/>
				</tabs>
				<tabpanels id="tbpMain">
					<tabpanel>
						<listbox width="250px">
							<listhead sizable="true">
								<listheader label="name"/>
								<listheader label="gender"/>
							</listhead>
							<listitem>
								<listcell label="Mary"/>
								<listcell label="FEMALE"/>
							</listitem>
							<listitem>
								<listcell label="John"/>
								<listcell label="MALE"/>
							</listitem>
							<listitem>
								<listcell label="Jane"/>
								<listcell label="FEMALE"/>
							</listitem>
							<listitem>
								<listcell label="Henry"/>
								<listcell label="MALE"/>
							</listitem>
						</listbox>
					</tabpanel>
				</tabpanels>
			</tabbox>
			<zscript><![CDATA[
				public void openNewTab()
				{
					Tabpanel tabPanel = new Tabpanel();
					tbpMain.appendChild(tabPanel);

					Tab tab = new Tab();
					tab.setLabel("Tab2");
					tbsMain.appendChild(tab);

					tabPanel.appendChild(new Label("Test"));

					tab.setSelected(true);
				}
			]]></zscript>
		</window>`,
	);
	// Click on the toolbarbutton
	await page.locator("zk=.z-toolbarbutton").click();
	await expect(page.locator("zk=@tab")).toHaveCount(2); // the click's change has arrived

	// Verify there is no javascript error
	await expect(page.locator("zk=.z-error")).toHaveCount(0);

	// Verify that the label in the tab exists
	await expect(page.locator("zk=.z-label:contains(Test)").first()).toBeAttached();
});
