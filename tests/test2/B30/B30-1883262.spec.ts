import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1883262Test.scala.
test("B30-1883262", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>1.Please focus in and out the input element, you should not see any error dialog.</n:p>
			<n:p>2.The textbox shall disappear.</n:p>

			<window id="win">
				<zscript><![CDATA[
					Constraint ctt = new Constraint() {
						public void validate(Component comp, Object value) throws WrongValueException {
							try {
								throw new WrongValueException( comp, "Error" );
							}finally{
								Events.postEvent(new Event("onChange", comp, null));
							}
						}
					}
				]]></zscript>
				<button id="blur" label="blur"/>
				<textbox id="txtbox" constraint="\${ctt}" onChange="self.clearErrorMessage();win.detach();"/>
			</window>
		</zk>`,
	);
	const txtbox = page.locator("zk=$txtbox");
	await txtbox.focus();
	const error = page.locator("zk=.z-errorbox");
	await expect(error).toHaveCount(0); // error box should not exist
	await blurField(txtbox);
	await expect(page.locator("zk=.z-textbox")).toHaveCount(0); // txtbox should disappear
});
