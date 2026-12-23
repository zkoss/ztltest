import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1724571Test.scala.
test("B30-1724571", async ({ page }) => {
	await runZTL(
		`<window title="My First Window" border="normal" width="800px">
			<vbox>1.Type something in textbox.</vbox>
			<vbox>2.click "validate by set", you should see an error message box appear:Fail validation!!</vbox>
			<vbox>3.click "Throw exception directly", you should see "Failed!!!" message box.</vbox>
			<vbox>4.click "Show Error Message", then you should see a error message window. close it.</vbox>
			<vbox>5.click on :"clean up" you should see no errors anymore.</vbox>
			<vbox>6.click on "validate by set" and then click "cleanup" then you should see errors being cleaned up.</vbox>
			<vbox>7.click on "validate by set" again, then click "retrieve and cleanup", you should see error message cleaned up and displayed at bottom of this window.</vbox>
			<vbox>8.click on "cleanup by update" and you should see errors cleaned up and textbox appear 'ab'.</vbox>

			<vbox>
				<textbox id="box" constraint="no empty:Fail validation!!" />
				<button id="btn1" onClick="box.getValue()" label="Validate by get (it shall fail if error is not cleaned up)"/>
				<button id="btn2" onClick="box.setValue(&quot;&quot;)" label="Validate by set (it shall fail)"/>
				<button id="btn3" onClick="fail()" label="Throw exception directly"/>
				<button id="btn4" onClick="alert(box.getErrorMessage())" label="Show Error Message"/>
				<button id="btn5" onClick="cleanup()" label="Cleanup"/>
				<button id="btn6" onClick="cleanup2()" label="Retrieve and Cleanup"/>
				<button id="btn7" onClick="box.setValue(&quot;ab&quot;)" label='Cleanup by update (textbox will appear "ab")'/>
				<label id="info"/>
			</vbox>
			<zscript>
				public void cleanup() {
					box.clearErrorMessage();
				}
				public void cleanup2() {
					info.value = box.getErrorMessage();
					cleanup();
				}
				public void fail() {
					throw new WrongValueException(box, "Failed!!!");
				}
			</zscript>
		</window>`,
	);
	const box = page.locator("zk=$box");
	const btn1 = page.locator("zk=$btn1");
	const btn2 = page.locator("zk=$btn2");
	const btn3 = page.locator("zk=$btn3");
	const btn4 = page.locator("zk=$btn4");
	const btn5 = page.locator("zk=$btn5");
	const btn6 = page.locator("zk=$btn6");
	const btn7 = page.locator("zk=$btn7");
	const info = page.locator("zk=$info");
	const errorboxContent = page.locator("zk=.z-errorbox-content");
	await box.pressSequentially("test");
	await blurField(box);
	await expect(errorboxContent).toHaveCount(0);
	await btn1.click();
	await waitResponse(); // the check below must see the reply
	await expect(errorboxContent).toHaveCount(0);
	await btn2.click();
	await expect(errorboxContent).toHaveCount(1);
	await btn1.click();
	await waitResponse(); // the checks below must see the reply
	await expect(errorboxContent).toHaveCount(1);
	await expect(prop(errorboxContent, "innerHTML")).toBe("Fail validation!!");
	await btn3.click();
	await expect(prop(errorboxContent, "innerHTML")).toBe("Failed!!!");
	await btn4.click();
	await expect(prop(page.locator("zk=@window .z-messagebox .z-label"), "innerHTML")).toBe("Failed!!!");
	// for event thread compatible
	// the message box's button
	await page.locator('zk=@window[mode="modal"] @button,@window[mode="highlighted"] @button').click();
	await btn5.click();
	// for event thread compatible
	await expect(page.locator('zk=@window[mode="modal"],@window[mode="highlighted"]')).toHaveCount(0);
	await expect(errorboxContent).toHaveCount(0);
	await btn2.click();
	await expect(errorboxContent).toHaveCount(1);
	await btn5.click();
	await expect(errorboxContent).toHaveCount(0);
	await btn2.click();
	await expect(errorboxContent).toHaveCount(1);
	await expect(prop(info, "innerHTML")).toBe("");
	await btn6.click();
	await expect(errorboxContent).toHaveCount(0);
	await expect(prop(info, "innerHTML")).toBe("Fail validation!!");
	await btn7.click();
	await expect(box).toHaveValue("ab");
});
