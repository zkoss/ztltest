import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1784Test.scala.
test("B60-ZK-1784", async ({ page }) => {
	await runZTL(
		`<?page title="new page title" contentType="text/html;charset=UTF-8"?>
		<zk xmlns:n="native">
			Click the button, no JS should appear: tabbox will be invalidated, the component nested in native element in Tab1 should not cause a problem
			<tabbox id="tabbox" apply="org.zkoss.zktest.test2.B60_ZK_1784_Composer">
				<tabs id="tabs">
					<tab id="tab1" label="Tab 1" />
					<tab id="tab2" label="Tab 2" selected="true" />
				</tabs>
				<tabpanels id="tabpanels">
					<tabpanel>
						<n:div>
							<div hflex="0">
								Test inside native
							</div>
						</n:div>
					</tabpanel>
					<tabpanel>
						<button id="button" label="click me">
						</button>
					</tabpanel>
				</tabpanels>
			</tabbox>
		</zk>`,
	);
	await page.locator("zk=.z-button").click();
	await waitResponse(); // the check below must see the reply

	await expect(page.locator("zk=.z-error"), "should see no javascript error").toHaveCount(0);

	await page.locator("zk=.z-tab:contains(1)").click();
	await waitResponse(); // the check below must see the reply

	await expect(page.locator("zk=.z-error"), "should see no javascript error").toHaveCount(0);
});
