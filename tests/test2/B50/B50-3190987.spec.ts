import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3190987Test.scala.
test("B50-3190987", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click "add" button.</li>
					<li>The content of the tabbox shall be "new".</li>
					<li>The "old" shall be hided.</li>
				</ol>
			]]></html>
			<button label="add">
				<attribute name="onClick"><![CDATA[
					Tab tab = new Tab("Tab");
					tab.setSelected(true);
					tabs.insertBefore(tab, tabs.getFirstChild());
					Tabpanel panel = new Tabpanel();
					new Label("new").setParent(panel);
					tabpanels.insertBefore(panel, tabpanels.getFirstChild());
				]]></attribute>
			</button>
			<tabbox id="tabbox">
				<tabs id="tabs">
					<tab label="tab" />
				</tabs>
				<tabpanels id="tabpanels">
					<tabpanel>old</tabpanel>
				</tabpanels>
			</tabbox>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=@tabpanel:visible")).toHaveText("new");
});
