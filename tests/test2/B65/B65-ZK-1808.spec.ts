import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1808Test.scala.
test("B65-ZK-1808", async ({ page }) => {
	await runZTL(
		`<?page title="new page title" contentType="text/html;charset=UTF-8"?>
		<zk xmlns:n="native">
			select tab2 and close it, should not cause an error, also creation of new tabs should not be affected

			<tabbox id="tabbox" >
				<tabs id="tabs">
					<tab id="tab1" label="Tab 1" closable="true"/>
					<tab id="tab2" label="Tab 2" closable="true"/>
				</tabs>
				<tabpanels id="tabpanels">
					<tabpanel id="panel1">
						Panel 1
					</tabpanel>
					<tabpanel id="panel2">
						Panel 2
					</tabpanel>
				</tabpanels>
			</tabbox>
			<button label="add" >
				<attribute name="onClick">
					<![CDATA[
						Tab tab = new Tab("Tab new");
						tab.setClosable(true);
						tabs.appendChild(tab);
						Tabpanel tabpanel = new Tabpanel();
						tabpanel.appendChild(new Label("Content new"));
						tabpanels.appendChild(tabpanel);
					]]>
				</attribute>
			</button>
			<idspace id="sec">
				same should work in accordion mold

				<tabbox id="tabbox-accordion" mold="accordion" width="200px">
					<tabs id="tabs">
						<tab id="tab1" label="Tab 1" closable="true"/>
						<tab id="tab2" label="Tab 2" closable="true"/>
					</tabs>
					<tabpanels id="tabpanels">
						<tabpanel id="panel1">
							Panel 1
						</tabpanel>
						<tabpanel id="panel2">
							Panel 2
						</tabpanel>
					</tabpanels>
				</tabbox>
				<button label="add" >
					<attribute name="onClick">
						<![CDATA[
							Tab tab = new Tab("Tab new");
							tab.setClosable(true);
							tabs.appendChild(tab);
							Tabpanel tabpanel = new Tabpanel();
							tabpanel.appendChild(new Label("Content new"));
							tabpanels.appendChild(tabpanel);
						]]>
					</attribute>
				</button>

			</idspace>
		</zk>`,
	);
	async function checkError(value: string, index: number) {
		// Tab 2, in the first tabbox of that mold
		const tab = page.locator("zk=.z-" + value + " .z-tab-text:contains(Tab 2)").first();
		const tabs = page.locator("zk=.z-" + value).first().locator("zk=.z-tab"); // that tabbox's tabs
		await tab.click();
		await waitResponse(); // the panel slide leaves no mark when it ends, and a close click is ignored until then
		await tab.locator("zkn=cls").click(); // its close button
		await expect(tabs).toHaveCount(1); // the click's change has arrived
		await expect(page.locator("zk=.z-error"), "should see no javascript error").toHaveCount(0);
		await page.locator("zk=.z-button:contains(add)").nth(index).click(); // that tabbox's add button
		await expect(tabs).toHaveCount(2); // the click's change has arrived
		await expect(page.locator("zk=.z-error"), "should see no javascript error").toHaveCount(0);
	}

	await checkError("tabbox", 0);
	await checkError("tabbox-accordion", 1);
});
