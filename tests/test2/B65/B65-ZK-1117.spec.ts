import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1117Test.scala.
test("B65-ZK-1117", async ({ page }) => {
	await runZTL(
		`<window title="My First Window" border="normal">
			<label multiline="true">
          1.click button, you should get alert : spinner value is null
2.change the spinner value to 1,then click button, you should get alert : spinner value is 1
3.clear the spinner value to empty,then click button, you should get alert : spinner value is null
4. please check the behavior with double spinner, the result should be the same
        </label>
			<spinner id="s"/>
			<button label="click1" onClick='alert("spinner value "+s.getValue())'/>
			<doublespinner id="sd"/>
			<button label="click2" onClick='alert("doublespinner value "+sd.getValue())'/>
		</window>`,
	);
	const msgbox = page.locator("zk=.z-messagebox-window");
	const msgboxBtn = page.locator("zk=.z-messagebox-window .z-button");
	const spinnerTest = async (clickTxt: string, upperbtn: Locator, snpinerinp: Locator) => {
		// click button, you should get the spinner error message.
		const clickbtn = page.locator(`zk=.z-button:contains(${clickTxt})`);
		await clickbtn.click();
		await expect(msgbox, "Should show a alert box").toBeVisible();
		await msgboxBtn.click();

		// change the spinner value to 1,then click button, you should get alert : spinner value is 1
		await upperbtn.click();
		await blurField(snpinerinp);
		await clickbtn.click();
		await expect(msgbox, "Should show a alert box").toBeVisible();
		await msgboxBtn.click();

		await expect(msgbox).toHaveCount(0); // the Messagebox has closed
		// clear the spinner value to empty,then click button, you should get the spinner error messag.
		await snpinerinp.focus();

		await snpinerinp.press("End");
		for (let i = 0; i < 3; i++) await snpinerinp.press("Backspace");

		await expect(snpinerinp).toHaveValue("");
		await clickbtn.click();
		await expect(msgbox, "Should show a alert box").toBeVisible();
		await msgboxBtn.click();
	};

	const spinner = page.locator("zk=.z-spinner");
	const doublespinner = page.locator("zk=.z-doublespinner");
	// each one's up button and input
	await spinnerTest("click1", spinner.locator("zkn=btn-up"), spinner.locator("zkn=real"));
	await spinnerTest("click2", doublespinner.locator("zkn=btn-up"), doublespinner.locator("zkn=real"));
});
