import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3036584Test.scala.
test("B50-3036584", async ({ page }) => {
	await runZTL(
		`<?page title="new page title" contentType="text/html;charset=UTF-8"?>
		<zk>
			<html><![CDATA[
				<ol>
					<li>Move mouse over one of the menu below (don't click)</li>
					<li>If the popup remains (no closed), it is correct</li>
					<li>Then, click the menu item and the popup shall be closed</li>
				</ol>
			]]></html>
			<window title="new page title" border="normal">
				<menubar>
					<menuitem label="Test" />
					<menu label="Project" image="/img/Centigrade-Widget-Icons/Briefcase-16x16.png">
						<menupopup>
							<menuitem image="/img/Centigrade-Widget-Icons/BriefcaseSpark-16x16.png" label="New"
								onClick="alert(self.label)" />
							<menuitem image="/img/Centigrade-Widget-Icons/BriefcaseOpen-16x16.png" label="Open"
								onClick="alert(self.label)" />
							<menuitem image="/img/Centigrade-Widget-Icons/DisketteBlack-16x16.png" label="Save"
								onClick="alert(self.label)" />
							<menuseparator />
							<menuitem label="Exit" image="/img/Centigrade-Widget-Icons/DoorOpen-16x16.png" onClick="alert(self.label)" />
						</menupopup>
					</menu>
				</menubar>
				<window title="Test" mode="popup" border="normal">
					Test...
				</window>
			</window>
		</zk>`,
	);
	const popupWindow = page.locator('zk=@window[title="Test"]');
	await page.locator("zk=.z-menu > a").hover();
	await waitResponse(); // the check below must see the window after the hover
	await expect(popupWindow).toBeVisible();
	await page.locator("zk=.z-menuitem").first().click({ position: { x: 6, y: 6 } }); // "Test", in the menubar
	await expect(popupWindow).toBeHidden();
});
