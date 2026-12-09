import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_941Test.scala.
test("B50-ZK-941", async ({ page }) => {
	await runZTL(
		`<zk xmlns:h="xhtml">
			<h:pre>
                      1. Enter 1.239 and blur, the error message will be shown at its right side
	2. Enter 1.0  and blur, it should clear the error message
	3. Repeat 1 and 2 for the second decimalbox, and the message will be a popup (error box).
                    </h:pre>
			<div apply="org.zkoss.zktest.test2.B50_ZK_941_Composer">
				<groupbox>
					<caption label="custom constraint"/>
					<vlayout>
						<div> Message: <label id="label" style="color:red;"/> </div>
						<div> decimal <decimalbox id="dec" format="#.##" width="150px" roundingMode="UNNECESSARY"/> </div>
						<div> double <doublebox id="dbl" format="#.##" width="150px" roundingMode="UNNECESSARY"/> </div>
					</vlayout>
				</groupbox>
			</div>
			<groupbox>
				<caption label="no custom constraint"/>
				<vlayout>
					<div> decimal <decimalbox format="#.##" width="150px" roundingMode="UNNECESSARY"/> </div>
					<div> doublebox <doublebox format="#.##" width="150px" roundingMode="UNNECESSARY"/>			</div>
				</vlayout>
			</groupbox>
		</zk>`,
	);
	const message = page.locator("zk=.z-label[style*=red]");
	const errorbox = page.locator("zk=.z-errorbox");

	const dec0 = page.locator("zk=.z-decimalbox:eq(0)"); // the decimalbox with the custom constraint
	await dec0.pressSequentially("1.239");
	await blurField(dec0);
	await expect(message, "the error message will be shown at its right side").toContainText("1.239");

	await caretToLineEnd(dec0);
	for (let i = 0; i < 3; i++) await dec0.press("Backspace");
	await dec0.pressSequentially("0");
	await blurField(dec0);
	await expect(message, "should clear the error message").not.toContainText("1.239");

	const dec1 = page.locator("zk=.z-decimalbox:eq(1)"); // the decimalbox with no custom constraint
	await dec1.pressSequentially("1.239");
	await blurField(dec1);
	await expect(errorbox, "the error message will be shown at its right side").toHaveCount(1);

	await caretToLineEnd(dec1);
	for (let i = 0; i < 3; i++) await dec1.press("Backspace");
	await dec1.pressSequentially("0");
	await blurField(dec1);
	await expect(errorbox, "should clear the error message").toHaveCount(0);
});
