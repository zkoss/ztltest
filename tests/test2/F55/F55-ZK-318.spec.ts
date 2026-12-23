import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F55/F55_ZK_318Test.scala.
ignoreBrowsers("ios,android");
test("F55-ZK-318", async ({ page }) => {
	await runZTL();
	const messageBox = page.locator("zk=$messageBox");
	const messageBoxTwo = page.locator("zk=$messageBoxTwo");
	const li = page.locator("zk=$li");
	const bd = page.locator("zk=$bd");
	const bd2 = page.locator("zk=$bd2");
	const cbx = page.locator("zk=$cbx");
	const ppOne = page.locator("zk=$ppOne");
	const ppTwo = page.locator("zk=$ppTwo");
	const pp2About = ".z-menu:contains(About)";
	const pp2Menu = ".z-menu:contains(Menu)";
	const pp2ColorPicker = ".z-menu:contains(Color)";
	const mbHelp = page.locator("zk=$mbHelp");
	const bdReal = bd.locator("zkn=real"); // its label part
	const bdBtn = bd.locator("zkn=btn"); // its drop-down button
	const bd2Real = bd2.locator("zkn=real"); // its label part
	const bd2Btn = bd2.locator("zkn=btn"); // its drop-down button
	const cbxLabel = cbx.locator("zkn=cnt"); // its label
	const messageBoxLabel = page.locator("zk=.z-label:contains(message box)").first(); // the "message box" label
	const colorPalette = page.locator("zk=.z-colorpalette-popup:visible").first();

	const clickAndCheck = async (wgt: Locator, cnt: string[], box: Locator[]) => {
		await wgt.click();
		for (let i = 0; i < cnt.length; i++) {
			await expect(prop(box[i], "value"), "Should has this message: " + cnt[i]).toContain(cnt[i]);
		}
	};

	const openMenu = async (wgts: string[]) => {
		for (const wgt of wgts) {
			// the first of the menus whose text has it, and its label
			await page.locator(`zk=${wgt}`).first().locator("zkn=a").hover();
		}
	};

	// step 1
	await clickAndCheck(bdReal, ["combobutton one clicked"], [messageBox]);
	// step 2
	await clickAndCheck(bdBtn, ["combobutton one opened", "popup opened"], [messageBox, messageBoxTwo]);
	await expect(ppOne, "combobutton one should opened").toBeVisible();

	// step 3
	await clickAndCheck(bdBtn, ["combobutton one closed"], [messageBox]);
	await expect(ppOne, "combobutton one should closed").toBeHidden();

	// step 4
	await clickAndCheck(bd2Real, ["combobutton two clicked"], [messageBox]);
	await clickAndCheck(bd2Btn, ["combobutton two opened", "popup opened"], [messageBox, messageBoxTwo]);
	await expect(ppTwo, "combobutton two should opened").toBeVisible();

	await clickAndCheck(bd2Btn, ["combobutton two closed"], [messageBox]);
	await expect(ppTwo, "combobutton two should closed").toBeHidden();

	// step 5
	await clickAndCheck(bd2Btn, ["combobutton two opened"], [messageBox]);

	// step 6
	await openMenu([pp2About, pp2Menu, pp2ColorPicker]);
	await expect(colorPalette, "Color picker should opened").toBeVisible();
	// step 7
	await mbHelp.click();
	await openMenu([".z-menu:contains(About1)"]);
	await messageBoxLabel.click();

	// step 8
	await clickAndCheck(bd2Btn, ["combobutton two opened"], [messageBox]);
	// don't know why we need two pp2ColorPicker but it works
	await openMenu([pp2About, pp2Menu, pp2ColorPicker, pp2ColorPicker]);
	await expect(colorPalette, "Color picker should opened").toBeVisible();

	// step 9
	await clickAndCheck(bdBtn, ["combobutton one opened"], [messageBox]);
	await expect(ppOne, "combobutton one should opened").toBeVisible();
	await firstChild(li).click(); // the "John" cell
	await expect(ppOne, "combobutton one should opened").toBeHidden();

	// step 10
	await cbxLabel.click();

	// step 11
	await page.locator("zk=.z-button:contains(change image)").click();
	await expect(bd.locator(".z-combobutton-image")).toHaveAttribute("src", /coffee/); // the click's change has arrived

	// step 12
	await clickAndCheck(
		page.locator("zk=@button:contains(open combobutton one)"),
		["combobutton one opened", "popup opened"],
		[messageBox, messageBoxTwo],
	);
	await messageBoxLabel.click();

	// step 13
	await clickAndCheck(
		page.locator("zk=@button:contains(open combobutton two)"),
		["combobutton two opened", "menu popup opened"],
		[messageBox, messageBoxTwo],
	);
	await messageBoxLabel.click();

	// step 14
	await cbxLabel.click();
	await waitResponse(); // the click below must come after the reply turns autodrop off
	const content = page.locator("zk=@window .z-window-content");
	const bgColor = await prop(content, "style.backgroundColor");
	await bd2Btn.click();
	await openMenu([pp2About, pp2Menu, pp2ColorPicker, pp2ColorPicker]);
	await page.locator("zk=.z-colorpalette-color:eq(22)").click();
	await expect(prop(content, "style.backgroundColor"), "The background color didn't change").not.toBe(bgColor);

	// step 15
	await page.locator("zk=@button:contains(change child)").click();
	await waitResponse(); // the click below must come after the reply has swapped the two popups
	await bdBtn.click();
	await expect(ppTwo, "combobutton two should opened").toBeVisible();
	await bd2Btn.click();
	await expect(ppOne, "combobutton one should opened").toBeVisible();
});
