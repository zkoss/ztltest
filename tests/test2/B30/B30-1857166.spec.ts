import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1857166Test.scala.
test("B30-1857166", async ({ page }) => {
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
					Listbox lb = new Listbox();
					new Listitem("test").setParent(lb);
					tabPanel.appendChild(lb);

					tab.setSelected(true);
				}
			]]></zscript>
		</window>`,
	);
	const toolbarbutton = page.locator("zk=@toolbarbutton");
	const tabs = page.locator("zk=@tab");

	// Click button
	await toolbarbutton.click();
	await expect(tabs).toHaveCount(2); // the click's change has arrived

	// Verify no error
	await expect(page.locator("zk=.z-msgbox-error")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);

	// Tab2 must be added
	await expect(page.locator("zk=@tab:eq(1)")).toHaveCount(1);

	// Verify Listbox is added
	await expect(page.locator("zk=@tabpanel:eq(1) @listbox")).toBeVisible();

	await toolbarbutton.click();
	await expect(tabs).toHaveCount(3); // the click's change has arrived

	// Verify no error
	await expect(page.locator("zk=.z-msgbox-error")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);

	// Tab3 must be added
	await expect(page.locator("zk=@tab:eq(2)")).toHaveCount(1);

	// Verify Listbox is added
	await expect(page.locator("zk=@tabpanel:eq(2) @listbox")).toBeVisible();
});
