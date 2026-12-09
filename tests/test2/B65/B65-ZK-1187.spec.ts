import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1187Test.scala.
test("B65-ZK-1187", async ({ page }) => {
	await runZTL(
		`<zk>
			1. Please click the button, and then the style of the tab is the same as selected.
			<button  label="Click Me" onClick='tab.sclass="def"'/>
			<tabbox width="250px">
				<tabs>
					<tab id="tab" label="Tab 1" sclass="abc" closable="true"/>
				</tabs>
				<tabpanels>
					<tabpanel>This is panel 1</tabpanel>
				</tabpanels>
			</tabbox>
		</zk>`,
	);
	await page.locator("zk=@button:eq(0)").click();
	await expect(page.locator("zk=@tab.def"), "the style of the tab is the same as selected").toHaveCount(1);
});
