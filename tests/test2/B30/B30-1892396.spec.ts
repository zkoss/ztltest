import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1892396Test.scala.
test("B30-1892396", async ({ page }) => {
	await runZTL(
		`<window title="Clone test">
			<vbox>
				<html><![CDATA[
					Steps:<br/>
					1. Type "mm" to the first textbox<br/>
					2. Type "kk" to the second textbox, and you shall see "kk" is shown instead of "mm".
				]]></html>

				<label style="background:blue;color:white;" id="l"/>
				<textbox id="t1" onChange="l.value = self.value"/>
			</vbox>
			<zscript>
				Textbox t2 = t1.clone();
				t2.setId("t2");
				t2.setParent(t1.parent);
			</zscript>
		</window>`,
	);
	const l = page.locator("zk=$l");
	const t1 = page.locator("zk=$t1");
	const t2 = page.locator("zk=$t2");
	await t1.focus();
	await t1.pressSequentially("mm");
	await blurField(t1);
	await expect(l).toHaveText("mm");
	await t2.focus();
	await t2.pressSequentially("kk");
	await blurField(t2);
	await expect(l).toHaveText("kk");
});
