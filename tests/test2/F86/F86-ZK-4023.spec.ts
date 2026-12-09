import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F86/F86_ZK_4023Test.scala.
test("F86-ZK-4023", async ({ page }) => {
	await runZTL();
	// an error Messagebox, a field's error box or ZK's JavaScript error box
	const error = page.locator("zk=.z-messagebox-error, .z-errorbox, .z-error");
	const dateInput1 = page.locator("zk=$d1 > input");
	const dateInput2 = page.locator("zk=$d2 > input");

	await dateInput1.fill("Jan 0, 2018");
	await blurField(dateInput1);
	await waitResponse(); // the checks below must see the reply
	await expect(dateInput1).toHaveValue("Dec 31, 2017");
	await expect(error).toHaveCount(0);

	await dateInput1.fill("Feb 30, 2018");
	await blurField(dateInput1);
	await waitResponse(); // the checks below must see the reply
	await expect(dateInput1).toHaveValue("Mar 2, 2018");
	await expect(error).toHaveCount(0);

	await dateInput1.fill("Dec 20, 2018");
	await blurField(dateInput1);
	await waitResponse(); // the checks below must see the reply
	await expect(dateInput1).toHaveValue("Dec 20, 2018");
	await expect(error).toHaveCount(0);

	await dateInput2.fill("Jan 0, 2018");
	await blurField(dateInput2);
	await expect(dateInput2).toHaveValue("Jan 0, 2018");
	await expect(error.first()).toBeAttached();
	await dateInput2.fill("");
	await blurField(dateInput2);

	await dateInput2.fill("Feb 30, 2018");
	await blurField(dateInput2);
	await expect(dateInput2).toHaveValue("Feb 30, 2018");
	await expect(error.first()).toBeAttached();
	await dateInput2.fill("");
	await blurField(dateInput2);

	await dateInput2.fill("Dec 20, 2018");
	await blurField(dateInput2);
	await waitResponse(); // the checks below must see the reply
	await expect(dateInput2).toHaveValue("Dec 20, 2018");
	await expect(error).toHaveCount(0);
});
