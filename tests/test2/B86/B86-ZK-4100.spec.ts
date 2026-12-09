import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_4100Test.scala.
test("B86-ZK-4100", async ({ page }) => {
	await runZTL();
	// an error Messagebox, a field's error box or ZK's JavaScript error box
	const error = page.locator("zk=.z-messagebox-error, .z-errorbox, .z-error");
	const input = "31.11.2018";
	const dateInput1 = page.locator("zk=@datebox:eq(0) > input");
	const dateInput2 = page.locator("zk=@datebox:eq(1) > input");
	const dateInput3 = page.locator("zk=@datebox:eq(2) > input");
	const dateInput4 = page.locator("zk=@datebox:eq(3) > input");
	await dateInput1.fill(input);
	await blurField(dateInput1);
	await expect(dateInput1).toHaveValue(input);
	await expect(error.first()).toBeAttached();
	await dateInput1.fill("");
	await blurField(dateInput1);
	await dateInput2.fill(input);
	await blurField(dateInput2);
	await expect(dateInput2).toHaveValue(input);
	await expect(error.first()).toBeAttached();
	await dateInput2.fill("");
	await blurField(dateInput2);
	await dateInput3.fill(input);
	await blurField(dateInput3);
	await waitResponse(); // the checks below must see the reply
	await expect(dateInput3).toHaveValue("01.12.2018");
	await expect(error).toHaveCount(0);
	await dateInput4.fill(input);
	await blurField(dateInput4);
	await expect(dateInput4).toHaveValue(input);
	await expect(error.first()).toBeAttached();
});
