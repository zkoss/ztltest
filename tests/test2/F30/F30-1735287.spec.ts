import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F30/F30_1735287Test.scala.
test("F30-1735287", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:h2>[ 1735287 ] Disable Toolbarbutton</n:h2>
			<n:ol>
				<n:li>Click the button1 and button3(gray link), then you should not see any dialog.</n:li>
				<n:li>Click the enable btn1 and enable btn3, now you can click button1 and button3 showing alert message.</n:li>
			</n:ol>
			<window title="Disable Toolbarbutton" border="normal" width="300px">
				<caption>
					<toolbarbutton id="btn3" disabled="true" label="button3" onClick='alert("You should not see this dialog!");'/>
					<toolbarbutton id="en3" label="enable btn3" onClick="btn3.disabled=false"/>
				</caption>
				<toolbar>
					<toolbarbutton id="btn1" disabled="true" label="button1" onClick='alert("You should not see this dialog!");'/>
					<toolbarbutton id="en1" label="enable btn1" onClick="btn1.disabled=false"/>
				</toolbar>
			</window>
		</zk>`,
	);
	const btn3 = page.locator("zk=$btn3");
	const btn1 = page.locator("zk=$btn1");
	const msgbox = page.locator("zk=.z-messagebox-window");
	await expect(msgbox).toHaveCount(0);
	// disabled, which za11y marks aria-disabled: Playwright's click waits for that to clear unless forced
	await btn1.click({ force: true });
	await waitResponse(); // the check below must see the reply
	await expect(msgbox).toHaveCount(0);
	// disabled too
	await btn3.click({ force: true });
	await waitResponse(); // the check below must see the reply
	await expect(msgbox).toHaveCount(0);
	await page.locator("zk=$en1").click();
	await waitResponse(); // the next click must come after its reply, which enables btn1
	await btn1.click();
	await expect(msgbox).toHaveCount(1);
	await page.locator("zk=.z-messagebox-button").click();
	await expect(msgbox).toHaveCount(0);
	await page.locator("zk=$en3").click();
	await waitResponse(); // the next click must come after its reply, which enables btn3
	await btn3.click();
	await expect(msgbox).toHaveCount(1);
});
