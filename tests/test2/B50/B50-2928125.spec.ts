import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2928125Test.scala.
test("B50-2928125", async ({ page }) => {
	await runZTL(
		`<window>
			<html><![CDATA[
				<ul>
					<li>Click the add/remove button first, and then click the test button.
					You shall see a modal window.</li>
					<li>Then, do it again. You shall see nothing</li>
				</ul>
			]]></html>
			<zscript>
				EventListener listener;
			</zscript>
			<button label="add/remove listener">
				<attribute name="onClick"><![CDATA[
					if (listener != null) {
						target.removeEventListener("onClick", listener);
						listener = null;
					} else {
						target.addEventListener("onClick", listener = new EventListener() {
							public void onEvent(Event evt) {
								alert("listener added");
							}
						});
					}
				]]></attribute>
			</button>
			<button id="target" label="test"/>
		</window>`,
	);
	const addRemove = page.locator('zk=@button[label="add/remove listener"]');
	const target = page.locator("zk=$target");
	const btn1 = page.locator("zk=$btn1"); // the alert's OK button
	await addRemove.click();
	await waitResponse(); // "test" sends its clicks to the server only once this reply has arrived
	await target.click();
	await expect(btn1).toHaveCount(1);
	await btn1.click();
	await addRemove.click();
	await target.click();
	await waitResponse(); // the check below must see the reply
	await expect(btn1).toHaveCount(0);
});
