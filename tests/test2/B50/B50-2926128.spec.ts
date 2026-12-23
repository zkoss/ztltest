import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2926128Test.scala.
test("B50-2926128", async ({ page }) => {
	await runZTL(
		`<zk>
			1. The Datebox below should has value inside
			<separator/>
			2. Click this <button id="btn1" label="Set Null Value" onClick="db.setValue(null);"/>, the Datebox below should become empty
			<separator/>
			3. Click this <button id="btn2" label="Get Datebox Value" onClick="alert(db.getValue());"/>, it will popup a window, and the text inside should be "null"
			<separator/>
			4. Click this <button id="btn3" label="Set Current Date" onClick="db.setValue(new Date())"/>, the Datebox should set current date. And doesn't popup a Calendar. If a Calendar popup, it's wrong.
			<separator/>
			<datebox id="db" onCreate="db.setValue(new Date());"/>
		</zk>`,
	);
	const real = page.locator("zk=.z-datebox").locator("zkn=real"); // its input
	await expect(real).not.toHaveValue("");
	const x = await real.inputValue();
	await page.locator("zk=$btn1").click();
	await expect(real).toHaveValue("");
	await page.locator("zk=$btn2").click();
	await expect(page.locator("zk=.z-window-highlighted .z-messagebox .z-label")).toHaveText("null");
	await page.locator("zk=.z-window-highlighted .z-button").click();
	await page.locator("zk=$btn3").click();
	await expect(real).toHaveValue(x);
});
