import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2973059Test.scala.
test("B50-2973059", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ul>
					<li>Type "abc" in the text box and click the button</li>
					<li>Then, you shall see a message showing up with "abc"</li>
				</ul>
			]]></html>

			<textbox id="mytextbox" value="" width="240px" />
			<button id="btn" label="xxx" image="/img/inet.png" onClick="alert(mytextbox.getValue())"
				mold="default"/>

		</zk>`,
	);
	const mytextbox = page.locator("zk=$mytextbox");
	await mytextbox.pressSequentially("abc");
	await blurField(mytextbox);
	await page.locator("zk=$btn").click();
	const alert = page.locator('zk=@window[title="ZK Test"]'); // ZK's alert
	await expect(alert.locator("zk=@label")).toHaveText("abc");
});
