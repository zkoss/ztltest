import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2914048Test.scala.
test("B50-2914048", async ({ page }) => {
	await runZTL(
		`<zk>
			1.Please click "orient" button, and then click "append" button.
			<separator/>
			2. You can see that the new "Append 1" label is added next to "Second"
			<box id="box">
				First
				<label value="Second"/>
			</box>
			<zscript>int cnt;
			</zscript>
			<button label="orient" onClick='box.setOrient(box.vertical?"horizontal":"vertical")'/>
			<button label="append" onClick='new Label("Append "+ ++cnt).setParent(box)'/>
		</zk>`,
	);
	// the box cell two after "Second"'s
	const afterSecond = page
		.locator('zk=@label[value="Second"]')
		.locator("xpath=..")
		.locator("xpath=following-sibling::*[1]")
		.locator("xpath=following-sibling::*[1]");
	const append1Cell = page.locator('zk=@label[value="Append 1"]').locator("xpath=.."); // "Append 1"'s box cell

	await page.locator('zk=@button[label="orient"]').click();
	await waitResponse(); // the append below must come after the orient's reply, which redraws the box
	await page.locator('zk=@button[label="append"]').click();
	await expect
		.poll(async () => {
			const s1 = await prop(afterSecond, "innerHTML");
			const s2 = await prop(append1Cell, "innerHTML");
			return s1 === s2;
		})
		.toBe(true);
});
