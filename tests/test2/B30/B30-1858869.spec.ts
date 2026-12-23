import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1858869Test.scala.
test("B30-1858869", async ({ page }) => {
	await runZTL(
		`<window id="w" title="Test of textbox with onOK">
			<textbox id="test" onOK="test()"/>
			<zscript>
				void test() {
					new Label(test.getValue()).setParent(w);
				}
			</zscript>
		</window>`,
	);
	const textbox = page.locator("zk=$test");
	await expect(page.locator("zk=.z-label")).toHaveCount(0);
	await textbox.pressSequentially("I am test string");
	await blurField(textbox);
	await textbox.focus();
	await textbox.press("Enter");
	await expect(page.locator("zk=.z-label")).toHaveText("I am test string");
});
