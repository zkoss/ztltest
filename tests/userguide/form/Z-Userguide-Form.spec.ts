import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/userguide/form/Z_Userguide_FormTest.scala.
test("Z-Userguide-Form", async ({ page }) => {
	await runZTL();
	const view = page.locator("zk=$view");

	const txt0 = view.locator("zk=@textbox").nth(0);
	await txt0.clear();
	await txt0.pressSequentially("Jumper");
	await expect(txt0).toHaveValue("Jumper");

	const txt1 = view.locator("zk=@textbox").nth(1);
	await txt1.clear();
	await txt1.pressSequentially("1234");
	await expect(txt1).toHaveValue("1234");

	const txt2 = view.locator("zk=@textbox").nth(2);
	await txt2.clear();
	await txt2.pressSequentially("1234");
	await expect(txt2).toHaveValue("1234");

	const int0 = view.locator("zk=@intbox").nth(0);
	await int0.clear();
	await int0.pressSequentially("1234");
	await expect(int0).toHaveValue("1234");

	const int1 = view.locator("zk=@intbox").nth(1);
	await int1.clear();
	await int1.pressSequentially("12345");
	await expect(int1).toHaveValue("12345");

	const decimalbox = page.locator("zk=@decimalbox");
	await decimalbox.clear();
	await decimalbox.pressSequentially("12.345");
	await blurField(decimalbox);
	await expect(decimalbox).toHaveValue("12.34");

	// constraint
	const txt4 = view.locator("zk=@textbox").nth(4);
	await txt4.clear();
	await txt4.pressSequentially("zk");
	await blurField(txt4);
	await expect(page.locator("zk=.z-errorbox")).toContainText("Please enter an e-mail address");
	await txt4.pressSequentially("zk@zkoss.org");
	await blurField(txt4);
	await page.locator("zk=$intro").focus();
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(0);

	// spinner
	const spinnerInput = page.locator("zk=@spinner").locator("zkn=real"); // its input
	await page.locator("zk=.z-spinner").locator("zkn=btn-up").click(); // its up arrow
	await expect.poll(async () => parseInt(await spinnerInput.inputValue())).toBeGreaterThan(3);
	await page.locator("zk=@spinner").locator("zkn=btn-down").click({ position: { x: 5, y: 5 } }); // its down arrow
	await expect.poll(async () => parseInt(await spinnerInput.inputValue())).toBeLessThanOrEqual(4);

	// colorbox
	const colorbox = page.locator("zk=@colorbox");
	const currcolor = colorbox.locator("zkn=currcolor"); // its colour swatch, which opens its popup
	await currcolor.click();
	await page.locator("zk=.z-colorpalette-color:eq(56)").click();
	await currcolor.click();
	await page.locator("zk=.z-colorbox").locator("zkn=picker-btn").click(); // the popup's picker button
	// a "#rrggbb" colour as style.backgroundColor reads it
	const rgb = (hex: string) => `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ")})`;
	await expect
		.poll(async () => {
			const currColor = await prop(currcolor, "style.backgroundColor");
			return rgb(await attr(colorbox, "value")) === currColor;
		})
		.toBe(true);
});
