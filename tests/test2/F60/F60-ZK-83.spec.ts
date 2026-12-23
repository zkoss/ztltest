import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_83Test.scala.
test("F60-ZK-83", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript>
				import org.zkoss.zktest.test2.ZK83Utils;
				session.setAttribute(org.zkoss.web.Attributes.PREFERRED_LOCALE, new Locale("en_US"));
			</zscript>
			<vlayout>
				<hlayout>
					<button id="btnOne" label="Say Yes" onClick='Messagebox.show("Say Yes", "Yes", Messagebox.YES, Messagebox.INFORMATION)'/>
					shows a message box with a button called Yes
				</hlayout>
				<hlayout>
					<button id="btnTwo" label="Hi, OK" onClick="ZK83Utils.test0(self)"/>
					shows a message box with a button called OK
				</hlayout>
				<hlayout>
					<button id="btnThree" label="Hi, Cancel and OK" onClick="ZK83Utils.test1(self)"/>
					shows a message box with two buttons: Cancel and OK
				</hlayout>
				<hlayout>
					<button id="btnFour" label="Hi, Cancel, OK and No" onClick="ZK83Utils.test2(self)"/>
					shows a message box with two buttons: Cancel, OK and No. And, the focus is OK.
				</hlayout>
			</vlayout>
		</zk>`,
	);
	const clickAndCheck = async (wgt: Locator, toCheck: string[], toClick: string[]) => {
		await wgt.click();
		const messagebox = page.locator("zk=.z-messagebox-window");
		let checkJq = messagebox.locator(`zk=.z-button:contains(${toCheck[0]})`);
		let oLeft = await measure(checkJq, "offsetLeft");
		await expect(checkJq, `Button ${toCheck[0]} exists`).toHaveCount(1);
		await expect(measure(checkJq, "offsetLeft"), "Button should in correct order").toBeGreaterThan(0);
		for (let i = 1; i < toCheck.length; i++) {
			checkJq = messagebox.locator(`zk=.z-button:contains(${toCheck[i]})`);
			await expect(checkJq, `Button ${toCheck[i]} exists`).toHaveCount(1);
			await expect(measure(checkJq, "offsetLeft"), "Button should in correct order").toBeGreaterThan(oLeft);
			oLeft = await measure(checkJq, "offsetLeft");
		}
		for (let j = 0; j < toClick.length; j++) {
			await messagebox.locator(`zk=.z-button:contains(${toClick[j]})`).click();
			if (j < toClick.length - 1) await waitResponse(); // the next click must hit the box its reply opens
		}
	};
	await clickAndCheck(page.locator("zk=$btnOne"), ["Yes"], ["Yes"]);
	await clickAndCheck(page.locator("zk=$btnTwo"), ["OK"], ["OK", "OK"]);
	await clickAndCheck(page.locator("zk=$btnThree"), ["Cancel", "OK"], ["OK", "OK"]);
	await clickAndCheck(page.locator("zk=$btnFour"), ["Cancel", "OK", "No"], ["OK", "OK"]);
});
