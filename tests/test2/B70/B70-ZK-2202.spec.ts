import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2202Test.scala.
test("B70-ZK-2202", async ({ page }) => {
	await runZTL();
	const db = page.locator("zk=.z-datebox");
	const real = db.locator("zkn=real"); // its input
	const value = await real.inputValue();
	await db.locator("zkn=btn").click(); // its drop-down button

	const timebox = page.locator("zk=.z-timebox").locator("zkn=real"); // the Timebox in the popup
	await timebox.press("Home");
	await timebox.press("ArrowRight");
	await timebox.press("ArrowRight");
	await timebox.press("ArrowRight");
	await timebox.press("ArrowUp");
	await timebox.press("Enter");
	await expect(real, "the value of datebox should be updated").not.toHaveValue(value);
});
