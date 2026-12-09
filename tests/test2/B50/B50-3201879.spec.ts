import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3201879Test.scala.
test("B50-3201879", async ({ page }) => {
	await runZTL(
		`<zk>
			<popup id="pop">
				<button label="Click me if you cannot see a dialog, that is a bug!" onClick="alert(&quot;yes! The bug is fixed!&quot;)"/>
			</popup>
			<window border="none" height="100%">
				<window id="win" visible="false" position="center">
					<button label="click again" onClick="pop.open(self)"/>
				</window>
				<button label="Click Me first." onClick="win.doModal()"/>
			</window>
		</zk>`,
	);
	await page.locator('zk=@button[label="Click Me first."]').click();
	await page.locator('zk=@button[label="click again"]').click();
	await page.locator('zk=@button[label="Click me if you cannot see a dialog, that is a bug!"]').click();
	const alert = page.locator('zk=@window[title="ZK Test"]'); // ZK's alert
	await expect(alert.locator("zk=@label")).toHaveText("yes! The bug is fixed!");
});
