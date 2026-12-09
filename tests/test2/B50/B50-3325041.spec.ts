import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3325041Test.scala.
test("B50-3325041", async ({ page }) => {
	await runZTL(
		`<zk>
			try to type floating number like "1.23" in the double spinner.
			<separator/>
			If floating number can't type in, it's a bug
			<separator/>
			click button next to input, see if the alerted value is the same as valued inputted.
			<separator/>
			follow above instruction for decimalbox and doublebox too.
			<separator/>

			doublespinner : <doublespinner id="ds"/>
			<button id="btn1" label="test1" onClick='alert(ds.value)'/>
			<separator/>
			decimalbox: <decimalbox id="db"></decimalbox>
			<button id="btn2" label="test2" onClick='alert(db.value)'/>
			<separator/>
			doublebox: <doublebox id="doub"></doublebox>
			<button id="btn3" label="test3" onClick='alert(doub.value)'/>
		</zk>`,
	);
	const inputClickCheck = async (inp: Locator, value: string, btn: Locator) => {
		await inp.click();
		await inp.fill(value);
		await blurField(inp);

		await expect(inp, "the value should be inputed correctly").toHaveValue(value);
		await btn.click();

		const msgbox = page.locator("zk=.z-messagebox-window");
		await expect(
			prop(msgbox.locator("zk=.z-label").first(), "innerHTML"),
			"the value in messagebox should equal to inputed value",
		).toBe(value);
		await msgbox.locator("zk=.z-button").first().click();
	};

	const dsInp = page.locator("zk=$ds").locator("zkn=real"); // its input
	await inputClickCheck(dsInp, "1.23", page.locator("zk=$btn1"));
	await inputClickCheck(page.locator("zk=$db"), "1.23", page.locator("zk=$btn2"));
	await inputClickCheck(page.locator("zk=$doub"), "1.23", page.locator("zk=$btn3"));
});
