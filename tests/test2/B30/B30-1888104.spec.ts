import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1888104Test.scala.
test("B30-1888104", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:ol>
				<n:li>press click me.</n:li>
				<n:li>click into the intbox and enter a positive number, say, 5.</n:li>
				<n:li>[IE,FF,SA]tab away,([Opera]Unfocus the intbox)  and the error message is shown and it should be "ABOVE" the popup.(Use Safari version 3.0.4 or later)</n:li>
			</n:ol>
			<window id="mainWindow">
				<label id="clickLbl" value="click me" popup="mypopup" />
				<popup id="mypopup" style="border: visible">
					<window width="200px">
						<intbox id="myIntbox" constraint="no positive" value="0"/>
					</window>
				</popup>
			</window>
		</zk>`,
	);
	const mypopup = page.locator("zk=$mypopup");
	const myIntbox = page.locator("zk=$myIntbox");
	await page.locator("zk=$clickLbl").click();
	await expect(measure(mypopup, "height")).toBeGreaterThan(0);
	await myIntbox.focus();
	await myIntbox.pressSequentially("5");
	await blurField(myIntbox);
	await myIntbox.press("Tab");
	await waitResponse(); // the checks below must see the reply
	const errbox = page.locator("zk=.z-errorbox");
	await expect(errbox).toHaveCount(1);
	await expect
		.poll(async () => {
			const errboxZIdx = parseInt(await prop(errbox, "style.zIndex"));
			const popupZIdx = parseInt(await prop(mypopup, "style.zIndex"));
			return errboxZIdx > popupZIdx;
		})
		.toBe(true);
});
