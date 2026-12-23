import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1936366Test.scala.
test("B30-1936366", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>Click the "Warning" button, and then close it, and then you should see the focus on the input element.</n:p>
			<separator/>
			<window title="Messagebox demo" border="normal">
				<textbox id="focus"/>
				<button label="Warning" width="100px">
					<attribute name="onClick"><![CDATA[{
						Messagebox.show("Warning is pressed", "Warning", Messagebox.OK,
							Messagebox.EXCLAMATION, new EventListener() {
								public void onEvent(Event event) throws Exception {
									focus.focus();
								}
							});

					}]]></attribute>
				</button>
			</window>
		</zk>`,
	);
	await page.locator("zk=@button:eq(0)").click(); // "Warning"
	await page.locator("zk=@button:eq(1)").click(); // the message box's OK button
	await expect(page.locator("zk=.z-window").locator("zk=.z-textbox")).toBeFocused();
});
