import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_702Test.scala.
test("B60-ZK-702", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>Click on button of combobutton, you should see a message box.</div>
			<combobutton id="cb" label="popup" onClick='alert(self.label)'>
			</combobutton>
		</zk>`,
	);
	await page.locator("zk=$cb").click();
	await expect(page.locator("zk=.z-window-highlighted:contains(popup)"), "Should show a message box").toHaveCount(1);
});
