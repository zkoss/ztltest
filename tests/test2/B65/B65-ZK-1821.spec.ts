import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1821Test.scala.
test("B65-ZK-1821", async ({ page }) => {
	await runZTL(
		`<?page title="new page title" contentType="text/html;charset=UTF-8"?>
		<zk xmlns:n="native" xmlns:w="client">
			<label multiline="true">
	1. Click "Select Tab2" button.
	2. Mouse over on red part, should not see JS Error showed.
	</label>
			<button id="tab2btn" label="Select Tab2">
				<attribute name="onClick">
					tabbox.setSelectedTab(tab2);
					tabbox.invalidate();
				</attribute>
			</button>
			<tabbox id="tabbox">
				<tabs id="tabs">
					<tab id="tab1" label="Tab 1"></tab>
					<tab id="tab2" label="Tab 2"></tab>
				</tabs>
				<tabpanels id="tabpanels">
					<tabpanel>Test</tabpanel>
					<tabpanel>
						<n:div>
							<div style="background:red;padding: 10px;">
								<attribute w:name="doMouseOver_"><![CDATA[
									function (evt) {
										if (!this.desktop) {
											zk.error('bind failed');
										}
									}
								]]></attribute>
								<window title="window inside native" vflex="true" hflex="false">
								</window>
							</div>
						</n:div>
					</tabpanel>
				</tabpanels>
			</tabbox>
		</zk>`,
	);
	await page.locator("zk=.z-button:contains(Tab)").click();
	// the red part: under Marble the window in it is 0 px tall, its title bar hidden
	await page.locator("zk=.z-window-embedded").locator("xpath=..").hover({ position: { x: 5, y: 5 } });
	await waitResponse(); // the check below must see an error the hover would raise
	await expect(page.locator("zk=.z-error"), "should see no javascript error").toHaveCount(0);
});
