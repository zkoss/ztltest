import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_909Test.scala.
test("B50-ZK-909", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8" ?>
		<zk>
			<div>step 1: click on save button without entering any data (you should see errorbox message)</div>
			<div>step 2: close errorbox1 and then errorbox2 (if you reverse the closing sequence then it will not cause this issue)</div>
			<div>step 3: enter some text into first textbox</div>
			<div>step 4: click on save again, the value of first textbox should not be cleared.</div>
			<vlayout>
				<hlayout>
					<label value="First textbox"></label>
					<textbox id="periodValue"></textbox>
				</hlayout>
				<hlayout>
					<label value="Second textbox"></label>
					<textbox id="periodValue1"></textbox>
				</hlayout>
				<button id="b" label="save">
					<attribute name="onClick"><![CDATA[
						import java.util.ArrayList;

						import org.zkoss.lang.Strings;
						import org.zkoss.zk.ui.WrongValueException;
						import org.zkoss.zk.ui.WrongValuesException;

						ArrayList wve = new ArrayList();
						if(Strings.isEmpty(periodValue.getValue())) {
							wve.add(new WrongValueException(periodValue, "Empty not allowed 1"));
						}
						if(Strings.isEmpty(periodValue1.getValue())) {
							wve.add(new WrongValueException(periodValue1, "Empty not allowed 2"));
						}
						if (wve.size() > 0) {
							WrongValueException[] wvea = new WrongValueException[wve.size()];
							for (int i = 0; i < wve.size(); i++) {
								wvea[i] = (WrongValueException) wve.get(i);
							}
							throw new WrongValuesException(wvea);
						}
					]]></attribute>
				</button>
			</vlayout>
		</zk>`,
	);
	const savebtn = page.locator("zk=.z-button:contains(save)");
	const errorbox = page.locator("zk=.z-errorbox");
	await savebtn.click();
	await expect(errorbox.first(), "should see errorbox message").toBeAttached();

	const cls = errorbox.first().locator("zkn=cls"); // the first error box's close button
	await cls.click();
	await cls.click();
	await expect(page.locator("zk=.z-textbox:eq(1)")).toBeFocused(); // the close's refocus of the second field has arrived
	await expect(errorbox, "should not see errorbox message").toHaveCount(0);

	const textbox = page.locator("zk=.z-textbox:eq(0)"); // the "First textbox" field
	await textbox.pressSequentially("1111");
	await blurField(textbox);

	await savebtn.click();
	const secondError = page.locator("zk=.z-errorbox:contains(Empty not allowed 2)");
	await expect(secondError).toBeVisible(); // the click's change has arrived
	await expect(textbox, "the value of first textbox should not be cleared.").toHaveValue(/1111/);
});
