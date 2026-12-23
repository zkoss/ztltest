import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1903399Test.scala.
test("B30-1903399", async ({ page }) => {
	await runZTL(
		`<window title="Context Menu and Right Click" border="normal" width="450px">
			<label id="desp" value="Right click at all following labels. It shall bring the context menu." />
			<separator bar="true"/>
			<label id="lb1" value="Direct assign" context="editPopup"/>
			<separator bar="true"/>
			<label id="test" value="setContext(editPopup)" />
			<separator bar="true"/>
			<label id="test2" value="setContext(editPopup.getID())" />

			<menupopup id="editPopup">
				<menuitem label="Undo"/>
				<menuitem label="Redo"/>
				<menu label="Sort">
					<menupopup>
						<menuitem label="Sort by Name" autocheck="true"/>
						<menuitem label="Sort by Date" autocheck="true"/>
					</menupopup>
				</menu>
			</menupopup>

			<zscript>
				test.setContext( editPopup );
				test2.setContext( editPopup.getId() );
			</zscript>
		</window>`,
	);
	const $cap = page.locator("zk=@window").locator("zkn=cap"); // its title bar
	const visibleMenus = page.locator("zk=@menupopup:visible");
	await expect(visibleMenus).toHaveCount(0);
	await page.locator("zk=$lb1").click({ button: "right" });
	await expect(visibleMenus.first()).toBeAttached();
	await $cap.click({ position: { x: 10, y: 10 } });
	await expect(visibleMenus).toHaveCount(0);
	await page.locator("zk=$test").click({ button: "right" });
	await expect(visibleMenus.first()).toBeAttached();
	await $cap.click({ position: { x: 10, y: 10 } });
	await expect(visibleMenus).toHaveCount(0);
	await page.locator("zk=$test2").click({ button: "right" });
	await expect(visibleMenus.first()).toBeAttached();
	await $cap.click({ position: { x: 10, y: 10 } });
	await expect(visibleMenus).toHaveCount(0);
});
