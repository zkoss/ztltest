import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_666Test.scala.
test("F60-ZK-666", async ({ page }) => {
	await runZTL(
		`<div>
			<html><![CDATA[
				<ul>
					<li>The first two lines shall be the same: value is "abc", and annotation
					is "@annot()".</li>
					<li>The last two lines shall be the same: value is "@annot()", and
					has no annotation.</li>
				</ul>
			]]></html>

			<zscript><![CDATA[
				void show(Component c) {
					c.parent.insertBefore(
						new Label(": " + c.getAnnotations("value", "annot")), c.nextSibling);
				}
			]]></zscript>

			<textbox value="abc" a:value="@annot()" xmlns:a="annotation"/>
			<separator onCreate="show(self.previousSibling)"/>
			<textbox value="@annot()">
				<attribute name="value">abc</attribute>
			</textbox>
			<separator onCreate="show(self.previousSibling)"/>

			<textbox z:value="@annot()" xmlns:z="zul"/>
			<separator onCreate="show(self.previousSibling)"/>
			<textbox>
				<attribute name="value">@annot()</attribute>
			</textbox>
			<separator onCreate="show(self.previousSibling)"/>
		</div>`,
	);
	const textboxes = page.locator("zk=.z-textbox");
	const labels = page.locator("zk=.z-label");
	await expect(
		textboxes.nth(0),
		'The first two lines shall be the same: value is "abc", and annotation is "@annot()".',
	).toHaveValue(/abc/);
	await expect(prop(labels.nth(0), "innerHTML")).toContain("@annot()");
	await expect(prop(labels.nth(1), "innerHTML")).toContain("@annot()");
	const message = 'The last two lines shall be the same: value is "@annot()", and has no annotation';
	await expect(textboxes.nth(2), message).toHaveValue(/@annot\(\)/);
	await expect(textboxes.nth(3), message).toHaveValue(/@annot\(\)/);
	await expect(prop(labels.nth(2), "innerHTML"), message).not.toContain("@annot()");
	await expect(prop(labels.nth(3), "innerHTML"), message).not.toContain("@annot()");
});
