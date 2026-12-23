import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z30/Z30_focusTest.scala.
test("Z30-focus", async ({ page }) => {
	await runZTL(
		`<window title="Test of focus">
			<html><![CDATA[
				<ol>
					<li>Click "Try 1" and the following window shall become modal
						and the focus remains on the first textbox</li>
					<li>Click "Restore to embedded"</li>
					<li>Click "Try 2' the focus shall remains on the second modal</li>
				</ol>
			]]></html>
			<window id="w" title="Window 1" border="normal" width="300px">
				<textbox id="t1" value="First"/>
				<textbox id="t2" value="Second"/>
				<button label="Restore to embedded" onClick="w.doEmbedded()"/>
				<button id="tb1" label="Try 1" onClick="t1.focus();w.doModal()"/>
				<button id="tb2" label="Try 2" onClick="t2.focus();w.doModal()"/>
			</window>
		</window>`,
	);
	await page.locator("zk=$tb1").click();
	await expect(page.locator("zk=$t1")).toBeFocused();
	await page.locator("zk=$tb2").click({ position: { x: 2, y: 2 } });
	await expect(page.locator("zk=$t2")).toBeFocused();
});
