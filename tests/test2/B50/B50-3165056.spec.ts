import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3165056Test.scala.
test("B50-3165056", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Open the bandbox.</li>
					<li>type some text in the textbox.</li>
					<li>click the button.</li>
					<li>The text shall be show in the model window.</li>
				</ol>
			]]></html>
			<bandbox id="bb">
				<bandpopup>
					Textbox: <textbox id="tb" />
				</bandpopup>
			</bandbox>
			<button label="show values" onClick='alert(tb.value)' />
		</zk>`,
	);
	const tb = page.locator("zk=$tb");
	await page.locator("zk=$bb").locator("zkn=btn").click(); // its drop-down button
	await tb.pressSequentially("xxx");
	await blurField(tb);
	await page.locator("zk=@button").click();
	const alert = page.locator('zk=@window[title="ZK Test"]'); // ZK's alert
	await expect(alert.locator("zk=@label")).toHaveText("xxx");
});
