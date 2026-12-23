import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2916146Test.scala.
test("B50-2916146", async ({ page }) => {
	await runZTL(
		`<zk>
			<textbox width="500px" value="Please press Backspace, the browser should do nothing." focus="true" readonly="true"/>
		</zk>`,
	);
	const textbox = page.locator("zk=@textbox");
	// TODO ,even if keypressnative not works , it still pass the test
	await textbox.press("End");
	await textbox.press("Backspace");
	await waitResponse(); // the check below must see any reply the key brings
	await expect(textbox).toHaveCount(1);
	await textbox.press("Backspace");
	await waitResponse(); // the check below must see any reply the key brings
	await expect(textbox).toHaveCount(1);
});
