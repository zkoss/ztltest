import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3053311Test.scala.
test("B50-3053311", async ({ page }) => {
	await runZTL(
		`<?page title="new page title" contentType="text/html;charset=UTF-8"?>
		<zk>
			<label multiline="true">
		<attribute name="value">
			1. Open the menubar, and see the color in the menu item
			2. Click "Vertical orient" to change menubar's orient
			3. Open the menubar again, the color shoule be the same, if it change to black, it'is wrong.
		</attribute>
	</label>
			<menubar id="menubar" width="100%">
				<menu image="/img/Centigrade-Widget-Icons/Spyglass-16x16.png">
					<menupopup>
						<menu label="Color Picker" content="#color=#184dc6" />
					</menupopup>
				</menu>
			</menubar>
			<checkbox id="chgOrient" label="Vertical orient">
				<attribute name="onCheck">
					menubar.orient = self.checked ? "vertical" : "horizontal";
				</attribute>
			</checkbox>
		</zk>`,
	);
	const menu = page.locator("zk=.z-menu").first(); // the menubar's menu
	const menupopup = page.locator("zk=@menupopup");

	await menu.click();
	await expect(menupopup).toBeVisible(); // the menu's popup has opened
	const color1 = await css(menu, "background-color");
	// its first line is blank, so 6,6 falls on the page: Playwright clicks there only when forced
	await page.locator("zk=@label:eq(0)").click({ force: true, position: { x: 6, y: 6 } }); // to blur
	await page.locator("zk=$chgOrient").locator("zkn=cnt").click(); // its label
	await waitResponse(); // its reply redraws the menubar, which would lose a click made meanwhile
	await menu.click();
	await expect(menupopup).toBeVisible(); // the menu's popup has opened
	await expect(menu).toHaveCSS("background-color", color1);
});
