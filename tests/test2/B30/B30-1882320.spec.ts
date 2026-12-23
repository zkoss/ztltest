import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1882320Test.scala.
test("B30-1882320", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">

			<n:p>setSelectionRange won't work at following case due to the smartupdate. If you see the text is selected from 1 to 2, it is correct.</n:p>
			<window id="win">

				<zscript>

					Textbox textboxTest = new Textbox();
					textboxTest.setParent(win);
					textboxTest.setValue( "0123456789" );
					textboxTest.setSelectionRange(1,3);

				</zscript>

			</window>

		</zk>`,
	);
	const textbox = page.locator("zk=@textbox");
	// Compare with selection
	await expect
		.poll(async () => [await prop(textbox, "selectionStart"), await prop(textbox, "selectionEnd")].toString())
		.toBe("1,3");
});
