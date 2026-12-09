import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_659Test.scala.
test("B60-ZK-659", async ({ page }) => {
	await runZTL(
		`<?page title="new page title" contentType="text/html;charset=UTF-8"?>
		<zk>
			<zscript><![CDATA[
				import org.zkoss.zul.*;
				class Ctrl extends org.zkoss.zk.ui.util.GenericForwardComposer {
					Div main;
					Div cave;
					Tabbox tabbox;
					Tabs tabs;
					Button btn;

					public void doAfterCompose(Component comp) throws Exception {
						super.doAfterCompose(comp);
					}

					public void onClick$btn() {
						tabs.getChildren().clear();
						for (int i = 1; i <= 3; i++) {
							Tab a = new Tab("Tab " + i);
							a.setParent(tabs);
						}
					}

					public void onSelect$tabbox(Event evt) {
						inf.appendChild(new Label("selectd " + tabbox.getSelectedTab().getLabel()));
					}
				}
			]]></zscript>
			<html><![CDATA[
				<h4>Test steps</h4>
				<ul>
					<li>Click "Create tab button"</li>
					<li>Click "Tab 2" will display a message, "selectd Tab 2", at the end</li>
					<li style="color:red;">Click "Tab 1" shall display another message, "selectd Tab 1", at the end (if not, it fails)</li>
				</ul>
			]]></html>
			<div id="main" apply="Ctrl">
				<button id="btn" label="Create tab"/>
				<div id="cave">
					<tabbox id="tabbox">
						<tabs id="tabs">
						</tabs>
					</tabbox>
				</div>
			</div>
			<vlayout id="inf"/>
		</zk>`,
	);
	await page.locator("zk=@button").click();

	await page.locator("zk=.z-tab:contains(Tab 2)").click();
	const tab2label = page.locator("zk=.z-vlayout-inner:contains(selectd Tab 2)");
	await expect(tab2label, "will display a message, 'selectd Tab 2' at the end").toHaveCount(1);

	await page.locator("zk=.z-tab:contains(Tab 1)").click();

	const tab1label = page.locator("zk=.z-vlayout-inner:contains(selectd Tab 1)");
	await expect(tab1label, "shall display another message, 'selectd Tab 1', at the end").toHaveCount(1);

	await expectEqual(
		prop(tab2label.locator("xpath=following-sibling::*[1]"), "innerHTML"),
		prop(tab1label, "innerHTML"),
		"shall display another message, 'selectd Tab 1', at the end",
	);
});
