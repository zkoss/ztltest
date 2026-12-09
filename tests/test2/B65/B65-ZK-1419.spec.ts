import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1419Test.scala.
test("B65-ZK-1419", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
	1. Change browser language to English.
	2. Type anything in the textbox to show errorbox.
	3. Mouseover on the errorbox to show the tooltip text and should be "Click to re-enter data".
	</label>
			<textbox id="emailTextbox" width="175px" constraint="/[a-zA-Z0-9_\\-.+]+@[a-zA-Z0-9_\\-.+]+/: invalid e-mail" maxlength="255" />
		</zk>`,
	);
	const textbox = page.locator("zk=@textbox");
	await textbox.pressSequentially("123123123");
	await blurField(textbox);
	await page.locator("zk=.z-errorbox").hover();
	await expect(
		page.locator("zk=.z-errorbox-content"),
		"the tooltip text should be 'Click to re-enter data'.",
	).toHaveAttribute("title", "Click to re-enter data");
});
