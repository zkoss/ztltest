import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2111900Test.scala.
test("B35-2111900", async ({ page }) => {
	await runZTL(
		`<window title="The onChanging event" border="normal">
			Please type some words in the textbox, then the instant-copy should work well.
			<grid width="80%">
				<rows>
					<row>onChanging textbox: <textbox multiline="true" rows="2"  onChanging="copy.value = event.value"/></row>
					<row>instant copy: <textbox id="copy" readonly="true"/></row>
				</rows>
			</grid>
		</window>`,
	);
	const textbox = page.locator("zk=@textbox").first(); // the onChanging textbox
	const testWord = "i am tester~happy~tester~~";
	await textbox.pressSequentially(testWord);
	await blurField(textbox);
	await expect(page.locator("zk=$copy")).toHaveValue(testWord);
});
