import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3285610Test.scala.
test("B50-3285610", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Inplace editor doesn't remove the border when focus out</li>
				</ol>
			]]></html>

			<textbox id="test1" inplace="true" onFocus="tb.focus();" value="text1"/>
			<textbox id="tb" inplace="true" value="text2"/>
		</zk>`,
	);
	const test1 = page.locator("zk=$test1");
	await test1.focus();
	await expect(page.locator("zk=$tb")).toBeFocused(); // the focus move to tb has arrived
	await test1.press("Tab");
	await waitResponse(); // the checks below must see the reply
	await expect(page.locator("zk=.z-textbox").first()).not.toHaveCSS("box-shadow", ""); // the "text1" Textbox
	// the "text1" Textbox
	await expect(page.locator("zk=input.z-textbox:eq(0)")).toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
});
