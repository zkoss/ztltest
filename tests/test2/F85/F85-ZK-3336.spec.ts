import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F85/F85_ZK_3336Test.scala.
test("F85-ZK-3336", async ({ page }) => {
	await runZTL();
	const tbeditor = page.locator("zk=@tbeditor .z-tbeditor-editor");
	const textbox = page.locator("zk=@textbox");
	await tbeditor.clear();
	await tbeditor.pressSequentially("Hello");
	await page.locator("zk=@button:eq(1)").click(); // the first "print value" button
	await expect
		.poll(
			async () => {
				const textboxValue = await prop(textbox, "value");
				return textboxValue.includes(await prop(tbeditor, "textContent"));
			},
			{ message: "onChange should be working" },
		)
		.toBe(true);
	await expect
		.poll(
			async () => {
				const textboxValue = await prop(textbox, "value");
				return textboxValue === (await attr(tbeditor, "Value"));
			},
			{ message: "Widget getValue is wrong" },
		)
		.toBe(true);

	await page.locator("zk=@button:eq(0)").click(); // setConfig
});
