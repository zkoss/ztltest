import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2970695Test.scala.
test("B50-2970695", async ({ page }) => {
	await runZTL(
		`<zk>
			Check only one error box appear
			<window>
				<zscript><![CDATA[
					import org.zkoss.zul.*;
					Constraint cons = new Constraint() {
						public void validate(Component comp, Object value) throws WrongValueException {
							throw new WrongValueException(comp, "You must upload an essence file");
						}
					};
					void doValidation() {
						cons.validate(button, null);
					}
				]]></zscript>
				<button id="button" label="Button" onClick="doValidation();" />
			</window>
		</zk>`,
	);
	await page.locator("zk=$button").click();
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(1);
});
