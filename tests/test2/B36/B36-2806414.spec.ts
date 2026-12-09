import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2806414Test.scala.
test("B36-2806414", async ({ page }) => {
	await runZTL(
		`<zk>
			Please type some words into the textbox and press "Enter", you should not see any Javascript error on the browser's status bar.
			<window  onOK='self.detach()'>
				<textbox onChanging=""/>
			</window>
		</zk>`,
	);
	const textbox = page.locator("zk=input.z-textbox");
	await textbox.focus();
	await textbox.pressSequentially("AAA");
	await textbox.press("Enter");
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
