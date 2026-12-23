import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2165067Test.scala.
test("B30-2165067", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Before doing anything, you should see 3 "test" labels.</li>
					<li>Click on "Remove" Button. The "test" labels should disappear, leaving only Button 2. If not, it is a bug.</li>
				</ol>
			]]></html>
			<div id="d">
				<label value="test"/>
				<label value="test"/>
				<label value="test"/>
				<button label="Button 2"/>
			</div>
			<button label="Remove">
				<attribute name="onClick"><![CDATA[
					ListIterator it = d.getChildren().listIterator(3);
					for (int n = 3; --n >= 0;) {
						it.previous();
						it.remove();
					}
				]]></attribute>
			</button>
		</zk>`,
	);
	const labels = page.locator("zk=.z-label:contains(test)");

	// Verify the existence of the labels
	await expect(labels, "The tree labels should does not exists").toHaveCount(3);

	// Click on the button
	await page.locator("zk=@button").nth(1).click(); // "Remove"

	// Verify the inexistence of the labels
	await expect(labels, "The tree labels should does not exists").not.toHaveCount(3);

	// Verify the existence of the "Button 2"
	await expect(
		page.locator("zk=@button:contains(Button 2)"),
		"The button 'Button 2' should does exists",
	).toHaveCount(1);
});
