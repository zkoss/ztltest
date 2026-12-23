import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1160Test.scala.
test("B60-ZK-1160", async ({ page }) => {
	await runZTL(
		`<zk xmlns:h="http://www.w3.org/1999/xhtml">
			<borderlayout
				width="100%"
				height="100%"
				style="padding: 0px"
				apply="org.zkoss.zktest.test2.B60_ZK_1160_TabController">
				<north>
					<panel title="Instruction">
						<panelchildren>
							<div>1. Please click on "person" under menu.</div>
							<div>2. A tab labeled "person" with included content should appear on the right panel below.</div>
							<div>3. Close the "person" tab.</div>
							<div>4. Exception should not have occured.</div>
						</panelchildren>
					</panel>
				</north>
				<west
					width="200px"
					splittable="true"
					collapsible="true">
					<vlayout
						spacing="0"
						height="100%"
						style="overflow:auto">
						<panel title="menu">
							<panelchildren>
								<vbox>
									<toolbarbutton
										id="btnPerson"
										label="person" />
								</vbox>
							</panelchildren>
						</panel>
					</vlayout>
				</west>
				<east
					width="18%"
					splittable="true"
					visible="false" />
				<center>
					<tabbox
						id="tabMain"
						width="100%"
						height="100%">
						<tabs></tabs>
						<tabpanels></tabpanels>
					</tabbox>
				</center>
			</borderlayout>
		</zk>`,
	);
	await page.locator("zk=.z-toolbarbutton:contains(person)").click();
	const tab = page.locator("zk=.z-tab");
	await expect(tab, " A tab labeled 'person' should appear on the right panel below.").toHaveCount(1);
	await tab.locator("zkn=btn").click(); // its close button
	await expect(tab).toHaveCount(0); // the click's change has arrived
	await expect(page.locator("zk=.z-window-modal"), "no exception").toHaveCount(0);
});
