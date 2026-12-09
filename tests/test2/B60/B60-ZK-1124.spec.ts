import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1124Test.scala.
test("B60-ZK-1124", async ({ page }) => {
	await runZTL(
		`<zk>
			<window border="normal" title="hello">
				<div>
					1. Click the button below to open the menu.<separator spacing="0px"/>
					2. Click away from the menu to close it, you should see a message box showed.
				</div>
				<button id="btn" label="Click me to popup dynamic menu">
					<attribute name="onClick"><![CDATA[
						Menupopup contextMenu = new Menupopup();
						contextMenu.addEventListener("onOpen", new EventListener() {
							public void onEvent(Event evt) {
								OpenEvent e = (OpenEvent) evt;
								if (!e.isOpen()) {
									Messagebox.show("Menu Closed...");
									evt.getTarget().detach();
								}
							}
						});
						Menu reportMenu = new Menu("MyMenu");
						contextMenu.appendChild(reportMenu);
						contextMenu.setPage(event.getTarget().getPage());
						contextMenu.open(20,20);
					]]></attribute>
				</button>
			</window>
		</zk>`,
	);
	await page.locator("zk=.z-button:contains(Click)").click();
	await expect(page.locator("zk=@menupopup")).toBeVisible(); // the click's menu has opened
	await page.locator("zk=.z-window-embedded").click();

	await expect(page.locator("zk=.z-messagebox-window .z-label"), "should see a message box showed.").toHaveText(
		"Menu Closed...",
	);
});
