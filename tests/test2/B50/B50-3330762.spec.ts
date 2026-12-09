import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3330762Test.scala.
test("B50-3330762", async ({ page }) => {
	await runZTL(
		`<zk>
			<label id="outer" value="outer" />
			<div></div>
			<separator/>
			1. Input "1" in spinner and click button "test"
			<separator/>
			2. If an exception is thrown, it is a bug.
			<separator/>
			3. Click the up arrow, the doublespinner value should change to 1.1
			<separator/>
			4. Click button "test", if there is an exception, it is a bug.
			<separator/>
			<doublespinner id="ds" step="0.1" />
			<button id="btn" label="test" onClick='lb.value = "" + ds.value' />
			Doublespinner Value: <label id="lb" />
		</zk>`,
	);
	const ds = page.locator("zk=$ds");
	const dsInp = ds.locator("zkn=real"); // its input
	const lb = page.locator("zk=$lb");
	const clickThenCheck = async (value: string) => {
		await page.locator("zk=$btn").click();

		await expect(lb, "the value of label should equal to the value of doublespinner").toHaveText(value);
		await expect(page.locator("zk=.z-window-highlighted"), "should not have Exception").toHaveCount(0);
		await expect(page.locator("zk=.z-window-modal"), "should not have Exception").toHaveCount(0);
	};

	await dsInp.click();
	await dsInp.fill("1");
	await blurField(dsInp);
	await page.locator("zk=$outer").click();
	await clickThenCheck("1.0");

	await ds.locator("zkn=btn-up").click(); // its up arrow
	await clickThenCheck("1.1");
});
