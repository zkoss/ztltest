import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1216Test.scala.
test("B60-ZK-1216", async ({ page }) => {
	await runZTL(
		`<?page title="B60-ZK-1216" contentType="text/html;charset=UTF-8"?>
		<zk>
			<window title="B60-ZK-1216" border="normal" mode="overlapped" position="center">
				<html>
					Please expand the combo-button below and click on one of the buttons in the popup window.<br/>
					The label for the combo-button should change to match that for the button clicked.<br/>
				</html>
				<combobutton id="comboBtn" label="open me">
					<popup>
						<vlayout>
							<button id="btn1" label="click me" onClick="comboBtn.label = self.label"></button>
							<button id="btn2" label="or me" onClick="comboBtn.label = self.label"></button>
							<button id="btn3" label="me too!" onClick="comboBtn.label = self.label"></button>
						</vlayout>
					</popup>
				</combobutton>
			</window>
		</zk>`,
	);
	const btn = page.locator("zk=.z-combobutton").locator("zkn=btn"); // its drop-down button
	const real = page.locator("zk=.z-combobutton").locator("zkn=real"); // its label and drop-down button
	await btn.click();
	await page.locator("zk=.z-button:contains(click me)").click();
	await expect(real, "The label for the combo-button should change to match that for the button clicked.").toHaveText(
		"click me",
	);

	await btn.click();
	await page.locator("zk=.z-button:contains(or me)").click();
	await expect(real, "The label for the combo-button should change to match that for the button clicked.").toHaveText(
		"or me",
	);

	await btn.click();
	await page.locator("zk=.z-button:contains(me too!)").click();
	await expect(real, "The label for the combo-button should change to match that for the button clicked.").toHaveText(
		"me too!",
	);
});
