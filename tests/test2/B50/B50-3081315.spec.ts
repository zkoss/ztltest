import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3081315Test.scala.
test("B50-3081315", async ({ page }) => {
	await runZTL(
		`<zk>
			<html>
				<![CDATA[
					<ol>
						<li>Click close button in tab1, a confirm dialog will appear.</li>
						<li>Click no</li>
						<li>the tab1 shall be selected</li>
					</ol>
				]]>
			</html>
			<zscript><![CDATA[
				public void doClose(Event event) {
					Tab tab = (Tab) event.getTarget();
					Messagebox.show("Delete?", "Prompt", Messagebox.YES | Messagebox.NO,
							Messagebox.QUESTION, new EventListener() {
								public void onEvent(Event evt) {
									if (Messagebox.YES == ((Integer) evt.getData())
											) {
										tab.close();
									}
								}
							});
					event.stopPropagation();
				}
			]]></zscript>
			<tabbox>
				<tabs>
					<tab label="tab1" closable="true" onClose="doClose(event);" />
					<tab label="tab2" closable="true" onClose="doClose(event);" />
					<tab label="tab3" closable="true" onClose="doClose(event);" />
				</tabs>
				<tabpanels>
					<tabpanel>Tab1</tabpanel>
					<tabpanel>Tab2</tabpanel>
					<tabpanel>Tab3</tabpanel>
				</tabpanels>
			</tabbox>
		</zk>`,
	);
	const tabs = page.locator("zk=.z-tab");
	await expect(tabs).toHaveCount(3);
	await page.locator("zk=.z-tab:eq(1)").locator("zkn=cls").click(); // tab2's close button
	await page.locator("zk=.z-button:eq(0)").click(); // the Messagebox's Yes button
	await expect(tabs).toHaveCount(2);
	await page.locator("zk=.z-tab:eq(0)").locator("zkn=cls").click(); // tab1's close button
	await page.locator("zk=.z-button:eq(1)").click(); // the Messagebox's No button
	await expect(page.locator("zk=.z-messagebox-window")).toHaveCount(0); // the Messagebox has closed
	await expect(tabs).toHaveCount(2);
});
