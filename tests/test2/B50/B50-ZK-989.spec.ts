import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_989Test.scala.
test("B50-ZK-989", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>1. Select item 3.</div>
			<div>2. Click 'Disabled' Button.</div>
			<div>3. Select item 4, and click 'Get Selected' Button. You should see "4" next to the button.</div>
			<div>4. Select item 3, and click 'Get Selected' Button. You should see "3".</div>
			<listbox id="listbox" mold="select">
				<listitem id="item\${each}" value="\${each}" label="\${each}" forEach="1,2,3,4"/>
			</listbox>
			<button label="Disable" onClick="item2.visible=false;"/>
			<button label="Get Selected" onClick="selectedValue.value=listbox.getSelectedItem().getValue();"/>
			<label value="" id="selectedValue"/>
		</zk>`,
	);
	const sel = page.locator("zk=.z-select");
	const getSelected = page.locator("zk=.z-button:contains(Get Selected)");
	await sel.selectOption({ label: "3" });
	await page.locator("zk=.z-button:contains(Disable)").click();
	await expect(page.locator("zk=$item2")).toHaveCount(0); // the click's change has arrived
	await sel.selectOption({ label: "4" });
	await getSelected.click();
	await expect(page.locator("zk=.z-label:contains(4)").first(), "should see '4' next to the button.").toBeAttached();
	await sel.selectOption({ label: "3" });
	await getSelected.click();
	await expect(page.locator("zk=.z-label:contains(3)").first(), "should see '3'").toBeAttached();
});
