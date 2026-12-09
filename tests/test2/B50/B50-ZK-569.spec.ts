import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_569Test.scala.
test("B50-ZK-569", async ({ page }) => {
	await runZTL(
		`<zk>
			<hbox>
				<div width="20px">1.</div><label value="Select item 'test 7'" />
			</hbox>
			<separator/>
			<hbox>
				<div width="20px">2.</div><label value="Click button 'show selection', you should see a message box contains" />
			</hbox>
			<separator/>
			<hbox>
				<div width="20px"></div><label value="Selected index: 10, label of selected item: test 7" />
			</hbox>
			<separator/>
			<hbox>
				<div width="20px">3.</div><label value="Click 'OK' to close the message box then Click button 'set 333 selected'" />
			</hbox>
			<separator/>
			<hbox>
				<div width="20px">4.</div><label value="Click button 'show selection', you should see a message box contains" />
			</hbox>
			<separator/>
			<hbox>
				<div width="20px"></div><label value="Selected index: 4, label of selected item: test 333" />
			</hbox>
			<separator/>
			<div>
				<listbox id="lb" mold="select">
					<listitem label="test 1" visible="false"/>
					<listitem label="test 2" visible="false"/>
					<listitem label="test 3"/>
					<listitem label="test 33"/>
					<listitem id="fff" label="test 333"/>
					<listitem label="test 3333"/>
					<listitem label="test 4" visible="false"/>
					<listitem label="test 5"/>
					<listitem label="test 555"/>
					<listitem label="test 6" visible="false"/>
					<listitem id="item7" label="test 7"/>
					<listitem label="test 7555"/>
					<listitem label="test 8" visible="false"/>
				</listbox>
				<button id="btn1" label="show selection">
					<attribute name="onClick">
						alert("Selected index: " + lb.getSelectedIndex() + ", label of selected item: " + lb.getSelectedItem().getLabel());
					</attribute>
				</button>
				<button id="btn2" label="set 333 selected">
					<attribute name="onClick">
						lb.setSelectedItem(fff);
					</attribute>
				</button>
			</div>
		</zk>`,
	);
	const lb = page.locator("zk=$lb");
	const btn1 = page.locator("zk=$btn1");
	const btn2 = page.locator("zk=$btn2");
	const message = page.locator("zk=.z-messagebox-window").locator("zk=.z-label");

	await lb.selectOption({ label: "test 7" });
	await btn1.click();

	await expect(message).toHaveText("Selected index: 10, label of selected item: test 7");
	await page.locator("zk=.z-messagebox-window .z-button").click();
	await btn2.click();
	await btn1.click();

	await expect(message).toHaveText("Selected index: 4, label of selected item: test 333");
});
