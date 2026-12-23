import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3259998Test.scala.
test("B50-3259998", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Close tab2 shall not cause js error.</li>
				</ol>
			]]></html>
			<tabbox width="500px">
				<tabs>
					<tab label="Tab 1" closable="true" />
					<tab label="Tab 2" closable="true" selected="true"/>
				</tabs>
				<tabpanels>
					<tabpanel>This is panel 1</tabpanel>
					<tabpanel>This is panel 2</tabpanel>
				</tabpanels>
			</tabbox>
		</zk>`,
	);
	await page.locator("zk=.z-tab:eq(1)").locator("zkn=cls").click(); // Tab 2's close button
	await expect(page.locator("zk=@tab")).toHaveCount(1); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
