import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2929189Test.scala.
test("B50-2929189", async ({ page }) => {
	await runZTL(
		`<zk>
			1.Click this <button label="Show Tabbox">
				<attribute name="onClick">
					mydiv.setVisible(true);
				</attribute>
			</button>
			, after click, it should display a tabbox below, if there is no tabbox, it's wrong
			<separator height="20px"/>
			<div id="mydiv" width="200px" height="200px" visible="false">
				<tabbox tabscroll="false">
					<tabs>
						<tab label="tab1" />
						<tab label="tab2" />
					</tabs>
					<tabpanels>
						<tabpanel>tabpanel1</tabpanel>
						<tabpanel>tabpanel2</tabpanel>
					</tabpanels>
				</tabbox>
			</div>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=.z-tabbox")).toHaveCount(1);
});
