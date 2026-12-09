import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3214754Test.scala.
test("B50-3214754", async ({ page }) => {
	await runZTL(
		`<zk>
			Please test the following cases:
			<separator/>
			1. type "test" into the textbox and focus out, it should alert an error.
			<separator/>

			2. clear the error popup and type "123" into the textbox and focus out, it shouldn't alert an error.
			<separator/>
			3. clear the error popup and type "12A3" into the textbox and focus out, they should alert an error.
			<separator/>
			<textbox constraint="/\\d+/"/>
			<separator/>
			4. Please test the step 1~3 with the following textbox as well.
			<separator/>
			<textbox constraint="/\\d*/"/>
		</zk>`,
	);
	const tb0 = page.locator("zk=@textbox:eq(0)"); // the textbox of cases 1 to 3
	const tb1 = page.locator("zk=@textbox:eq(1)"); // the textbox of case 4
	const errorbox = page.locator("zk=.z-errorbox");
	const cls = errorbox.locator("zkn=cls"); // its close button

	await tb0.fill("test");
	await blurField(tb0);
	await expect(errorbox).toHaveCount(1);
	await cls.click();
	await tb0.fill("123");
	await blurField(tb0);
	await waitResponse(); // the check below must see the reply
	await expect(errorbox).toHaveCount(0);
	await tb0.fill("12A3");
	await blurField(tb0);
	await expect(errorbox).toHaveCount(1);
	await cls.click();
	await tb0.fill("123");
	await blurField(tb0);
	await tb1.fill("test");
	await blurField(tb1);
	await expect(errorbox).toHaveCount(1);
	await cls.click();
	await tb1.fill("123");
	await blurField(tb1);
	await waitResponse(); // the check below must see the reply
	await expect(errorbox).toHaveCount(0);
	await tb1.fill("12A3");
	await blurField(tb1);
	await expect(errorbox).toHaveCount(1);
	await cls.click();
});
