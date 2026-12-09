import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1926990Test.scala.
test("B30-1926990", async ({ page }) => {
	await runZTL(
		`<window title="Btn Visibility" width="300px" border="normal">
			Clicks <button label="show or hide">
				<attribute name="onClick">
					tb.buttonVisible = cb.buttonVisible = db.buttonVisible = bb.buttonVisible
					= !tb.buttonVisible;
				</attribute>
			</button> and you shall see the button shown up together.
			<separator bar="true"/>
			<timebox id="tb" buttonVisible="false"/>
			<separator/>
			<combobox id="cb" buttonVisible="false"/>
			<separator/>
			<datebox id="db" buttonVisible="false"/>
			<separator/>
			<bandbox id="bb" buttonVisible="false"/>
		</window>`,
	);
	const btn0 = page.locator("zk=$tb").locator("zkn=btn"); // the Timebox's spin buttons
	const btn1 = page.locator("zk=$cb").locator("zkn=btn"); // the Combobox's drop-down button
	const btn2 = page.locator("zk=$db").locator("zkn=btn"); // the Datebox's calendar button
	const btn3 = page.locator("zk=$bb").locator("zkn=btn"); // the Bandbox's drop-down button
	await expect(btn0).toBeHidden();
	await expect(btn1).toBeHidden();
	await expect(btn2).toBeHidden();
	await expect(btn3).toBeHidden();
	await page.locator("zk=@button:eq(0)").click();
	await expect(btn0).toBeVisible();
	await expect(btn1).toBeVisible();
	await expect(btn2).toBeVisible();
	await expect(btn3).toBeVisible();
});
