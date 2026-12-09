import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2148Test.scala.
test("B70-ZK-2148", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
		1. Select "option 1" in the selectbox. 
		2. Click "clear" button.
		3. Open and close the selectbox should not see NullPotinerException showed.
	</label>
			<div>
				<selectbox id="selbox"
					onSelect='System.out.println(self.getSelectedIndex())' />
				<button id="btn" label="clear" onClick="clear()" />
				<zscript><![CDATA[
					ListModelList lml = new ListModelList();
					lml.add("option 1");
					lml.add("option 2");
					lml.add("option 3");
					lml.add("option 4");
					lml.add("option 5");
					selbox.setModel(lml);
					void clear() {
						selbox.setModel(null);
					}
				]]></zscript>
			</div>
		</zk>`,
	);
	const sel = page.locator("zk=.z-selectbox");
	await sel.click();
	await sel.selectOption({ label: "option 1" });
	await page.locator("zk=.z-button").click();
	await waitResponse(); // its reply redraws the selectbox, which would lose a click made meanwhile

	await sel.click();
	await waitResponse(); // the check below must see any select the click sends
	await expect(page.locator("zk=.z-window-modal"), "should not see NullPotinerException showed.").toHaveCount(0);

	await sel.click();
	await waitResponse(); // the check below must see any select the click sends
	await expect(page.locator("zk=.z-window-modal"), "should not see NullPotinerException showed.").toHaveCount(0);
});
