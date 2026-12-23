import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1879404Test.scala.
test("B30-1879404", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<window id="win" title="Debug" width="500px" border="normal">
				<vbox id="input" visible="false">
					<hbox>
						<textbox id="msg" style="width:240px" onOK="ms.value = self.value" />
						<label id="ms" value="Please type words in the textbox and press Enter button, and then you should see this message will be changed like your input.(IE only)"/>
					</hbox>
				</vbox>
				<div id="login">
					<vbox>
						<label value="Enter Chat" style="font-weight: bold"/>
						<hbox>
							NickName:
							<textbox id="nickname" constraint="no empty">
								<attribute name="onOK">
									nickname.setRawValue("");
									login.setVisible(false);
									input.setVisible(true);
								</attribute>
							</textbox>
							Please type words and press Enter button.
						</hbox>
					</vbox>
				</div>
			</window>
		</zk>`,
	);
	// 2010/10/27:TonyQ
	// browsers ie6,ie7,ie8,chrome,firefox,safari402
	// version zk505
	const nickname = page.locator("zk=$nickname");
	await nickname.pressSequentially("123");
	await nickname.focus();
	await nickname.press("Enter");
	const msg = page.locator("zk=$msg");
	await expect(msg).toBeVisible();
	await msg.pressSequentially("ryan is boring");
	await msg.focus();
	await msg.press("Enter");
	await expect(page.locator("zk=$ms")).toHaveText("ryan is boring");
});
