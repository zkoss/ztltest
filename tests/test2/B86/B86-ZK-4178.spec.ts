import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_4178Test.scala.
test("B86-ZK-4178", async ({ page }) => {
	await runZTL();
	// an error Messagebox, a field's error box or ZK's JavaScript error box
	const error = page.locator("zk=.z-messagebox-error, .z-errorbox, .z-error");
	const input = "Aug 32, 2018";
	const dateInput1 = page.locator("zk=$d1 > input");
	const dateInput2 = page.locator("zk=$d2 > input");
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
});
