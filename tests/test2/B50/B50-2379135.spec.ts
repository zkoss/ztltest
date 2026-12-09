import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2379135Test.scala.
test("B50-2379135", async ({ page }) => {
	await runZTL(
		`<window>
			<html><![CDATA[
				<ol>
					<li>Right click the second item, and then it shall be selected</li>
					<li>Right click the third item, and then it shall be selected</li>
					<li>Right click the button, and the fourth item shalln't be selected.</li>
				</ol>
			]]></html>
			<zscript><![CDATA[
				void show() {
					i.value = "selcted: " + l.selectedItem.label;
				}
			]]></zscript>
			<listbox id="l">
				<listitem id="li1" label="First"/>
				<listitem id="li2" label="Second (right-click)" onRightClick="show()"/>
				<listitem id="li3" label="Third (context)" context="editPopup"/>
				<listitem>
					<listcell><button id="btn1" label="context but no select" context="editPopup"/></listcell>
				</listitem>
			</listbox>
			<label id="i" multiline="true"/>
			<menupopup id="editPopup" onOpen="show()">
				<menuitem label="Undo"/>
				<menuitem label="Redo"/>
				<menu label="Sort">
					<menupopup>
						<menuitem label="Sort by Name" autocheck="true"/>
						<menuitem label="Sort by Date" autocheck="true"/>
					</menupopup>
				</menu>
			</menupopup>
		</window>`,
	);
	const l = page.locator("zk=$l");

	await page.locator("zk=$li2").click({ button: "right" });
	await expect(prop(l, "innerHTML")).toContain("Second");
	await page.locator("zk=$li3").click({ button: "right" });
	await expect(prop(l, "innerHTML")).toContain("Third");
	await page.locator("zk=$btn1").click({ button: "right" });
	await expect(prop(l, "innerHTML")).toContain("Third");
});
