import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2972980Test.scala.
test("B50-2972980", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click the "add listener" button first</li>
					<li>Then click "Click Me", and then you shall see a "onClick" dialog shown up</li>
				</ol>
			]]></html>
			<div id="d" style="border:1px solid blue">Click Me</div>
			<button label="add listener" onClick='d.setWidgetListener("onClick", "jq.alert(event.name)")'/>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await waitResponse(); // the click below needs the listener the reply adds
	await page.locator("zk=@label").click();
	await expect(page.locator("zk=.z-window-modal")).toHaveCount(1);
});
