import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1726783Test.scala.
test("B30-1726783", async ({ page }) => {
	await runZTL(
		`<window onCreate="add(self)">
			The Selected tab must be true.
			Tab 1: <label id="info1"/>
			Tab 2: <label id="info2"/>
			<zscript>
				void dump() {
					info1.value = "" + tab1.isSelected();
					info2.value = "" + tab2.isSelected();
				}
				void add(Component comp){
					Tabbox tabbox = new Tabbox();
					tabbox.addEventListener(Events.ON_SELECT, new EventListener(){
						public void onEvent(Event event) {
							dump();
						}
					});
					tabbox.setParent(comp);
					Tabs tabs = new Tabs();
					Tab tab = new Tab("tab1");
					tab.setId("tab1");
					tab.setParent(tabs);
					tab =new Tab("tab2");
					tab.setId("tab2");
					tab.setParent(tabs);
					tabs.setParent(tabbox);

					dump();
				}
			</zscript>
		</window>`,
	);
	const info1 = page.locator("zk=$info1");
	const info2 = page.locator("zk=$info2");
	const tab1 = page.locator("zk=$tab1");
	const tab2 = page.locator("zk=$tab2");
	await expect(info1).toHaveText("true");
	await expect(info2).toHaveText("false");
	await tab2.click();
	await expect(info1).toHaveText("false");
	await expect(info2).toHaveText("true");
	await tab1.click();
	await expect(info1).toHaveText("true");
	await expect(info2).toHaveText("false");
});
