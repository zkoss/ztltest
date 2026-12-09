import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1690583Test.scala.
test("B30-1690583", async ({ page }) => {
	await runZTL(
		`<vbox>
			<hbox>
				<popup width="300px" id="help">
					Help is coming.
				</popup>
				<textbox id="t" visible="false"/>
				<label tooltip="help" value="Help" />
			</hbox>
			align
			<button label="toggle" id="btn" onClick="t.visible = !t.visible"/>
		</vbox>`,
	);
	const help = page.locator("zk=$help");
	const t = page.locator("zk=$t");
	const btn = page.locator("zk=$btn");
	// Test visible
	await expect(help).toBeHidden();
	await expect(t).toBeHidden();
	await btn.click();
	await expect(t).toBeVisible(); // the click's change has arrived
	await expect(help).toBeHidden();
	await expect(t).toBeVisible();
	// Test invisible
	await btn.click();
	await expect(t).toBeHidden(); // the click's change has arrived
	await expect(help).toBeHidden();
	await expect(t).toBeHidden();
});
