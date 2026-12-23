import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3285052Test.scala.
test("B50-3285052", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Select tab 3.</li>
					<li>Remove tab 1, tab 2.</li>
					<li>Select tab 5. If you see two Tabpanels, it is a bug.</li>
				</ol>
			]]></html>
			<tabbox width="500px">
				<tabs>
					<tab label="Tab 1" closable="true" />
					<tab label="Tab 2" closable="true" />
					<tab label="Tab 3" closable="true" />
					<tab label="Tab 4" closable="true" />
					<tab label="Tab 5" closable="true" />
					<tab label="Tab 6" closable="true" />
				</tabs>
				<tabpanels>
					<tabpanel>This is panel 1</tabpanel>
					<tabpanel>This is panel 2</tabpanel>
					<tabpanel>This is panel 3</tabpanel>
					<tabpanel>This is panel 4</tabpanel>
					<tabpanel>This is panel 5</tabpanel>
					<tabpanel>This is panel 6</tabpanel>
				</tabpanels>
			</tabbox>
		</zk>`,
	);
	const tabs = page.locator("zk=@tab");
	const firstCls = page.locator("zk=.z-tab:eq(0)").locator("zkn=cls"); // the first tab's close button
	await page.locator('zk=@tab[label="Tab 3"]').click();
	await firstCls.click();
	await expect(tabs).toHaveCount(5); // the click's change has arrived
	await firstCls.click();
	await expect(tabs).toHaveCount(4); // the click's change has arrived
	await page.locator('zk=@tab[label="Tab 5"]').click();
	await expect(page.locator("zk=@tabpanel:visible")).toHaveText("This is panel 5");
});
