import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2074948Test.scala.
test("B35-2074948", async ({ page }) => {
	await runZTL(
		`<window title="Menu Demo" border="normal">
			<label value="Vertical Menu Popup position shall be correct"/>
			<window>
				<menubar orient="vertical">
					<menu id="menu" label="12321434564212347897413135498794123154678454674899765131549789451374897942134897">
						<menupopup>
							<menuitem label="1"/>
						</menupopup>
					</menu>
					<menu label="1">
						<menupopup>
							<menuitem label="1"/>
						</menupopup>
					</menu>
					<menu label="href">
						<menupopup>
							<menu label="popup">
								<menupopup>
									<menuitem label="item" checkmark="true">
									</menuitem>
								</menupopup>
							</menu>
							<menuitem label="checked" autocheck="true" checked="true"/>
							<menuitem label="unchecked, disabled" autocheck="true" checked="false" disabled="true"/>
							<menuitem label="checked, disable" autocheck="true" checked="true" disabled="true"/>
						</menupopup>
					</menu>
				</menubar>
			</window>
		</window>`,
	);
	const item = page.locator("zk=$menu");
	const popup = page.locator("zk=.z-menupopup"); // the open menu's popup: one that hasn't opened has no element

	// Click on first menu item
	await item.click();

	await expect
		.poll(
			async () => {
				// Record Menu Item position
				const xMenu = await measure(item, "offsetLeft");
				// Record Menu Popup position
				const xPopup = await measure(popup, "offsetLeft");
				// The popup must be at the right of the menu item
				return xPopup > xMenu;
			},
			{ message: "The popup must be at right and below of the menu item" },
		)
		.toBe(true);
	await expect
		.poll(
			async () => {
				const yMenu = await measure(item, "offsetTop");
				const yPopup = await measure(popup, "offsetTop");
				return Math.abs(yPopup - yMenu);
			},
			{ message: "The popup must be at right and below of the menu item" },
		)
		.toBeLessThanOrEqual(1);
});
