import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B102/B102_ZK_4861Test.scala.
test("B102-ZK-4861", async ({ page }) => {
	await runZTL();
	const timeboxInput = page.locator("zk=.z-timebox-input");
	const label = page.locator("zk=$lb");
	await timeboxInput.click();
	// the click can leave the caret inside "12:00"; the Backspaces below must start after it
	await caretToLineEnd(timeboxInput);

	const backSpaces = async () => {
		for (let i = 0; i < 6; i++) await timeboxInput.press("Backspace");
	};
	await backSpaces();
	await timeboxInput.pressSequentially("foobar");

	await blurField(timeboxInput);
	await waitResponse(); // the checks below must see the reply

	await expect(timeboxInput).toHaveValue("");
	await expect(label).toHaveText("");

	await backSpaces();
	await timeboxInput.pressSequentially("05:16");

	await blurField(timeboxInput);

	await expect(timeboxInput).toHaveValue("05:16");
	await expect(label).not.toHaveText("");
});
