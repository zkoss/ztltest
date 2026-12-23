import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2931212Test.scala.
test("B50-2931212", async ({ page }) => {
	await runZTL(
		`<tabbox  id="tabs">
			<tabs>
				<tab label="Close Me, you should see aa, rather than bb" closable="true" id="aa" onClose='alert(tabs.getSelectedTab().getId())'/>
				<tab label="Tab 2" closable="true" id="bb"/>
				<tab label="Tab 3" closable="true"/>
				<tab label="Tab 4" closable="true"/>
				<tab label="Tab 5" closable="true"/>
			</tabs>
			<tabpanels>
				<tabpanel>
					This is panel 1
				</tabpanel>
				<tabpanel>
					This is panel 2
					The second panel
				</tabpanel>
				<tabpanel>
					This is panel 3
				</tabpanel>
				<tabpanel>
					This is panel 4
				</tabpanel>
				<tabpanel>
					This is panel 5
				</tabpanel>
			</tabpanels>
		</tabbox>`,
	);
	await page.locator("zk=$aa").locator("zkn=cls").click(); // its close button
	await expect(prop(page.locator("zk=.z-messagebox-window .z-label"), "innerHTML")).toBe("aa");
});
