import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1879487Test.scala.
test("B30-1879487", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>There are two situations in which this events happen</n:p>
			<n:ol>
				<n:li>
					After loading zul, please drop down the list of items and click
					outside of the combobox (for example in order to close dropped
					down list without any selection) the onSelect event should not fire
					and messagebox 'on select: item is null' shouldn't appear.
				</n:li>
				<n:li>
					After loading zul, please focus in combobox, and then click on the 'anyMessage' button.
					It should not show any messages about the onSelect event. It should show "anyMessage".
				</n:li>
			</n:ol>
			<vbox>
				<combobox id="cb1" constraint="strict"
					onSelect="Messagebox.show(self.selectedItem != null ?
						self.selectedItem.value : &quot; on select: item is null&quot;);">
					<comboitem label="aaa" value="1" />
					<comboitem label="bbb" value="2" />
				</combobox>
				<zscript>

				</zscript>
				<button label="anyMessage"
					onClick="Messagebox.show(&quot;anyMessage&quot;)" />
			</vbox>
		</zk>`,
	);
	await page.locator("zk=.z-combobox").locator("zkn=btn").click(); // its drop-down button
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click elsewhere during it can be lost
	await page.locator("zk=p").click({ position: { x: 3, y: 3 } });
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-messagebox")).toHaveCount(0);
	await page.locator("zk=.z-button").click();
	await expect(page.locator("zk=.z-messagebox .z-label")).toHaveText("anyMessage");
});
