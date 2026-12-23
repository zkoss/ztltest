import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z30/Z30_sendEventTest.scala.
test("Z30-sendEvent", async ({ page }) => {
	await runZTL(
		`<vbox>
			sendEvent: You shall see TWO "done" lines after clicking the Test1 button.
			<button id="btn1" label="Test1" onClick='Events.sendEvent(new Event("onOK", self));b.value = a.value'
				onOK='a.value = "done"'/>
			<label id="a"/>
			<label id="b"/>

			postEvent: You shall see ONE "done" lines after clicking the Test2 button.
			<button id="btn2"  label="Test2" onClick='Events.postEvent(new Event("onOK", self));y.value = x.value'
				onOK='x.value = "done"'/>
			<label id="x"/>
			<label id="y"/>
		</vbox>`,
	);
	await page.locator("zk=$btn1").click();

	await expect(page.locator("zk=$a")).toHaveText("done");
	await expect(page.locator("zk=$b")).toHaveText("done");

	await page.locator("zk=$btn2").click();
	await expect(page.locator("zk=$x")).toHaveText("done");
	await expect(page.locator("zk=$y")).toHaveText("");
});
