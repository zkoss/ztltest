import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_2231Test.scala.
test("B65-ZK-2231", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
		Click "Upload" button, should not see any JS error.
	</label>
			<vbox hflex="1">
				<button label="Upload" onClick="vbox1.setVisible(true);" />
				<vbox hflex="1" id="vbox1" visible="false"></vbox>
				<window title="window" visible="false" border="normal">
					Window
				</window>
			</vbox>
		</zk>`,
	);
	await page.locator("zk=.z-button").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error"), "should see no javascript error").toHaveCount(0);
});
