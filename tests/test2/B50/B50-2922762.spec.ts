import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2922762Test.scala.
test("B50-2922762", async ({ page }) => {
	await runZTL(
		`<zk>
			The tabbox below doesn't show tabscroll.(Doesn't have left and right arrow button on the tabbox is correct )
			<separator height="30px"/>
			<tabbox width="150px" tabscroll="false">
				<tabs>
					<tab id="tab1" label="Tab 1" closable="true"/>
					<tab label="Tab 2" closable="true"/>
					<tab label="Tab 3" closable="true"/>
					<tab label="Tab 4" closable="true"/>
					<tab label="Tab 5" closable="true"/>
				</tabs>
				<tabpanels id="tabpnl">
					<tabpanel>This is panel 1</tabpanel>
					<tabpanel>This is panel 2</tabpanel>
					<tabpanel>This is panel 3</tabpanel>
					<tabpanel>This is panel 4</tabpanel>
					<tabpanel>This is panel 5</tabpanel>
				</tabpanels>
			</tabbox>
		</zk>`,
	);
	await expect(page.locator("zk=.z-tabs-left-scroll")).toHaveCount(0);
	await expect(page.locator("zk=.z-tabs-right-scroll")).toHaveCount(0);
});
