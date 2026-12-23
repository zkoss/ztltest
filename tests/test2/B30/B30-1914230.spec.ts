import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1914230Test.scala.
test("B30-1914230", async ({ page }) => {
	await runZTL(
		`<window title="Memory Leak Test">
			<vbox>
				<html><![CDATA[
					<ol>
						<li>Input invalid value in the combobox, e.g., xxx.</li>
						<li>Press TAB to change focus.</li>
						<li>An erorr massage is shown up, but no onSelect is fired.</li>
					</ol>
					In other words, if the client detects the error, it shall not notify
					the server (with onSelect).
				]]></html>

				<combobox id="cb" constraint="strict"
					onSelect='msg1.value = "onSelect is fired, " + (self.selectedItem != null ? self.selectedItem.label:"n/a")'
					onChange='msg2.value = "onChange is fired, " + self.value'>
					<comboitem label="aaa" value="1" />
					<comboitem label="bbb" value="2" />
				</combobox>
				<label id="msg1"/>
				<label id="msg2"/>
				<button label="reset message" onClick='msg1.value = msg2.value = ""'/>
				<button label="reset all" onClick='cb.value = msg1.value = msg2.value = ""' />
			</vbox>
		</window>`,
	);
	const real = page.locator("zk=$cb").locator("zkn=real"); // its input
	await real.focus();
	await real.pressSequentially("xxx");
	await blurField(real);
	await waitResponse(); // the checks below must see the reply
	await expect(page.locator("zk=$msg1")).toHaveText("");
	await expect(page.locator("zk=$msg2")).toHaveText("");
});
