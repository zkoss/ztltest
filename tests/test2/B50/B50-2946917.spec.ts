import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2946917Test.scala.
test("B50-2946917", async ({ page }) => {
	await runZTL(
		`<window id="main" title="Test of Server-side Validation">
			<html><![CDATA[
				<ul>
					<li>Click the textbox, does nothing, and then click outside of textbox.
					Then, "validate 1" shall be shown.</li>
					<li>Redo the previous step and no more message will be shown</li>
					<li>Click the textbox and type in something, and then click outside of textbox.
					Then, you shall see "validate 2" be shown</li>
				</ul>
				Why the first onblur always trigger validate?
				It is spec (since very old version), such that application can detect it
				if the user moves to a field that shall be filled something up.
			]]></html>
			<zscript>
				int cnt = 0;
				public class MyConstraint implements Constraint {
					public void validate(Component comp, Object value) {
						main.appendChild(new Label("validate "+ ++cnt));
					}
				}
				MyConstraint cst = new MyConstraint();
			</zscript>
			<textbox id="tbx" constraint="\${cst}"/>
		</window>`,
	);
	const tbx = page.locator("zk=$tbx");
	const labels = page.locator("zk=.z-label");
	for (let i = 0; i < 3; i++) {
		await tbx.focus();
		await blurField(tbx);
		await expect(labels).toHaveCount(1);
	}
	await tbx.focus();
	await tbx.pressSequentially("a");
	await blurField(tbx);
	await expect(labels).toHaveCount(2);
});
