import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3237Test.scala.
test("B80-ZK-3237", async ({ page }) => {
	await runZTL();
	const input = page.locator("zk=.z-combobox-input");
	const textbox = page.locator("zk=.z-textbox");
	await input.fill("a");
	await blurField(input);
	await textbox.fill("aa");
	await blurField(textbox);
	await waitResponse(); // the check below must see the reply

	await expect(textbox).toHaveValue("aa");
});
