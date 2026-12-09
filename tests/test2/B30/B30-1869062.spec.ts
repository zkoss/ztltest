import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1869062Test.scala.
test("B30-1869062", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>Please type the "c" word into combobox and then press the ENTER on the keyboard, it should not be shown any error.</n:p>
			<window title="Combobox demo" border="normal">
				Combobox:
				<combobox autodrop="true">
					<attribute name="onChange">
						if(self.getSelectedItem()!=null){
							msg.value = self.getSelectedItem().getLabel();
						}
					</attribute>
					<comboitem label="Simple and Rich" />
					<comboitem label="Cool!" />
					<comboitem label="Thumbs Up!" />
				</combobox>
				<label id="msg" />
			</window>
		</zk>`,
	);
	const combobox = page.locator("zk=.z-combobox").locator("zkn=real"); // its input
	await combobox.pressSequentially("C");
	await blurField(combobox);
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	// 2010/10/22 TonyQ:the comboitem should appear in window.
	await expect(page.locator("zk=.z-combobox").locator("zkn=pp")).toBeAttached(); // its popup
	await page.locator("zk=.z-comboitem:eq(1)").click(); // "Cool!"
	await expect(page.locator("zk=$msg")).toHaveText("Cool!");
});
