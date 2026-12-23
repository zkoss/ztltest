import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1877702Test.scala.
test("B30-1877702", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<vbox>
				Please select a comboitem, and then press the reset button, and then re-select the previous comboitem, the onSelect event should be fired.
				<combobox id="cb1" constraint="strict"
					onSelect='msg.value = "onSelect is fired, " + self.selectedItem.label'>
					<comboitem label="aaa" value="1" />
					<comboitem label="bbb" value="2" />
				</combobox>
				<label id="msg"/>
				<button id="reset" label="reset" onClick="cb1.selectedIndex = -1; msg.value = &quot;&quot;" />
			</vbox>
		</zk>`,
	);
	const combobox = page.locator("zk=.z-combobox");
	const btn = combobox.locator("zkn=btn"); // its drop-down button
	const real = combobox.locator("zkn=real"); // its input
	const item = page.locator("zk=.z-comboitem:eq(0)"); // "aaa"
	const msg = page.locator("zk=$msg");

	await btn.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await item.click();
	await expect(real).toHaveValue("aaa");
	await expect(msg).toHaveText("onSelect is fired, aaa");
	await page.locator("zk=$reset").click();
	await expect(page.locator("zk=.z-combobox-input")).toHaveValue("");
	await btn.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await item.click();
	await expect(real).toHaveValue("aaa");
	await expect(msg).toHaveText("onSelect is fired, aaa");
});
