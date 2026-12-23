import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1512Test.scala.
test("B60-ZK-1512", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
                      1. Click "Set Data" (setModel).
2. Click Listbox "Select All" Checkbox. No Scroll.
3. Click "Set Data".
4. Scroll to bottom, if the 51 - 100 data has checkbox selected, it is a bug.
5. Click "popup window".
6. Click "Set Data" inside popup window.
7. Click Listbox "Select All" Checkbox inside popup window.
8. Click "Set Data" again.
9. Listbox "Select All" Checkbox should work correctly.
                    </label>
			<window id="win" apply="org.zkoss.zktest.test2.B60_ZK_1512_Composer">
				<button id="btn1" label="Set Data"/>
				<button id="btn2" label="Clear Data"/>
				<button id="btn4" label="Show Select Number"/>
				<button id="btn3" label="popup window"/>
				<listbox id="lb" multiple="true" checkmark="true" height="500px" width="500px">
					<custom-attributes org.zkoss.zul.listbox.rod="false"/>
					<listhead>
						<listheader width="30px"/>
						<listheader label="1"/>
						<listheader label="2"/>
						<listheader label="3"/>
						<listheader label="4"/>
					</listhead>
					<template name="model">
						<listitem>
							<listcell label=""/>
							<listcell label="\${each}-1"/>
							<listcell label="\${each}-2"/>
							<listcell label="\${each}-3"/>
							<listcell label="\${each}-4"/>
						</listitem>
					</template>
				</listbox>
			</window>
		</zk>`,
	);
	const setBtn = page.locator("zk=.z-button:contains(Set Data)");
	const seldAllChk = page.locator("zk=.z-listheader").locator("zk=.z-listheader-checkable"); // the "Select All" checkbox

	await setBtn.click();
	await expect(page.locator("zk=.z-listitem").first()).toBeVisible(); // the data has arrived

	await seldAllChk.click();

	await setBtn.click();

	await page.locator("zk=.z-listbox-body").hover(); // the listbox's scrolling area
	await page.mouse.wheel(0, 2500);

	const listitem = page.locator("zk=tbody[id*=rows]").locator("zk=.z-listitem-selected");

	await expect
		.poll(() => listitem.count(), { message: "if the 51 - 100 data has checkbox selected, it is a bug." })
		.toBeLessThan(50);

	await page.locator("zk=.z-button:contains(popup)").click();

	const setBtnInWindow = page.locator("zk=.z-window-modal").locator("zk=.z-button:contains(Set Data)");
	// the popup window's "Select All" checkbox
	const seldAllChkInWindow = page
		.locator("zk=.z-window-modal")
		.locator("zk=.z-listheader")
		.locator("zk=.z-listheader-checkable");

	await setBtnInWindow.click();

	await seldAllChkInWindow.click();
	await waitResponse(); // the Set Data click below must follow the Select All reply

	await setBtnInWindow.click();
	await waitResponse(); // the click below must follow the reply that resets the data

	await seldAllChkInWindow.click();
	await expect(
		page.locator("zk=.z-window-modal .z-listitem-selected"),
		"Listbox 'Select All' Checkbox should work correctly.",
	).toHaveCount(10);
});
