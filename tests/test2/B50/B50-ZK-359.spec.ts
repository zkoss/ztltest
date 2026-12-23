import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_359Test.scala.
test("B50-ZK-359", async ({ page }) => {
	await runZTL(
		`<window title="Test" mode="modal" border="normal" width="80%">
			<html><![CDATA[
				<ol>
					<li>Check the first listbox. No item shall be selected (i.e., it shall be empty).</li>
					<li>Click embed and check the first listbox. No item shall be selected.</li>
					<li>Click modal and check again.</li>
					<li>Click the drop down of the bandbox. It will slide down and the listbox shown shall has no item being selected.</li>
				</ol>
			]]></html>

			<listbox id="lb1" rows="1" mold="select" w:onSelect="zk.log(this)" xmlns:w="client">
				<listitem label="Test"/>
			</listbox>
			<button id="btn1" label="embed" onClick="self.parent.doEmbedded()"/>
			<button id="btn2" label="modal" onClick="self.parent.doModal()"/>
			<bandbox id="bb">
				<bandpopup>
					<listbox id="lb2" rows="1" mold="select" w:onSelect="zk.log(this)" xmlns:w="client">
						<listitem label="Test"/>
					</listbox>
				</bandpopup>
			</bandbox>
		</window>`,
	);
	const lb1 = page.locator("zk=$lb1");
	const win = page.locator("zk=@window");
	const bb = page.locator("zk=$bb");
	await expect(lb1).toHaveValue("");
	await page.locator("zk=$btn1").click();
	await waitResponse(); // the check below must see the reply
	await expect(lb1).toHaveValue("");
	await page.locator("zk=$btn2").click();
	await waitResponse(); // the check below must see the reply
	await expect(lb1).toHaveValue("");
	const pp = bb.locator("zkn=pp"); // its popup
	await bb.locator("zkn=btn").click(); // its drop-down button
	await waitResponse(); // the check below must see the open's reply and the slide's end
	await expect(page.locator("zk=$lb2")).toHaveValue("");
});
