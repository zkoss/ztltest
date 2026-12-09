import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1914105Test.scala.
test("B30-1914105", async ({ page }) => {
	await runZTL();
	const tb = page.locator("zk=$tb");
	const ck1 = page.locator("zk=$ck1");
	const ck2 = page.locator("zk=$ck2");
	const real = tb.locator("zkn=real"); // its input
	const btnUp = page.locator("zk=.z-timebox").locator("zkn=btn-up"); // its up button
	await real.pressSequentially("12:00:00");
	await expect(real, "value should start with 12:00:00").toHaveValue(/12:00:00/);

	// test readonly
	await ck1.locator("zkn=cnt").click(); // its label
	await expect(real).not.toBeEditable(); // the readonly change has arrived
	// to the hour field by Left: on a Mac Home leaves the caret, and WebKit takes ⌘← in a read-only field as Back
	for (let i = 0; i < 8; i++) await real.press("ArrowLeft");
	await real.pressSequentially("12:00:01");
	await expect(real, "value should be 12:00:00").toHaveValue("12:00:00");

	await btnUp.click();

	const value = await real.inputValue();

	expect(value, "value should not be 12:00:00").not.toBe("12:00:00");

	// test disabled
	await ck2.locator("zkn=cnt").click(); // its label
	await expect(real).toBeDisabled(); // the disabled change has arrived

	await btnUp.click();

	await expect(real, "value should be " + value).toHaveValue(value);
});
