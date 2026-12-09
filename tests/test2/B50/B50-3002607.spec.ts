import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3002607Test.scala.
test("B50-3002607", async ({ page }) => {
	await runZTL(
		`<zk>
			<bandbox id="bb" readonly="true">
				<bandpopup>
					<textbox id="tb" value="test" />
				</bandpopup>
			</bandbox>
		</zk>`,
	);
	const textbox = page.locator("zk=.z-textbox");
	const tb = page.locator("zk=$tb");
	await page.locator("zk=$bb").locator("zkn=btn").click(); // its drop-down button
	const before = await textbox.inputValue();
	await tb.focus();
	await caretToLineEnd(tb);
	await tb.press("Backspace");
	await expect(textbox).not.toHaveValue(before);
});
