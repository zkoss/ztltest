import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_434Test.scala.
test("B50-ZK-434", async ({ page }) => {
	await runZTL();
	const tbInp = page.locator("zk=.z-timebox-input").first();
	const inputThenVerify = async (inp: Locator, value: string) => {
		await inp.pressSequentially(value);
		await expect(inp, 'it should appear "AM/PM" 12:12:12 in timebox').toHaveValue(/M 12:12:12/);
	};

	await tbInp.click();
	// move to the left most side
	// (by Left: Home doesn't move the caret on a Mac)
	for (let i = 0; i < 10; i++) await tbInp.press("ArrowLeft");
	await tbInp.press("Delete");
	await tbInp.press("Delete");
	await inputThenVerify(tbInp, "121212");

	await tbInp.press("ControlOrMeta+a"); // select all: ⌘A on a Mac
	await tbInp.press("Delete");
	await inputThenVerify(tbInp, "121212");
});
