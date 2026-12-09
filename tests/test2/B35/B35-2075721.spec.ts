import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2075721Test.scala.
test("B35-2075721", async ({ page }) => {
	await runZTL(
		`<zk>
			Click Button 1, Button 2, Button 3 and then Button 1.
			The label is changed but the space in between shall remain.
			<separator/>
			<button id="b1" label="Button 1">
				<attribute name="onClick">
					self.label = "" + new Date();
				</attribute>
			</button>
			<button id="b2" label="Button 2">
				<attribute name="onClick">
					self.label = "" + new Date();
				</attribute>
			</button>
			<button id="b3" label="Button 3">
				<attribute name="onClick">
					self.label = "" + new Date();
				</attribute>
			</button>
		</zk>`,
	);
	const b1 = page.locator("zk=$b1");
	const b2 = page.locator("zk=$b2");
	const b3 = page.locator("zk=$b3");

	// click button 1
	await b1.click();

	// label change
	await expect(b1).not.toHaveText("Button 1");
	const b1text = await prop(b1, "textContent");

	const b1t = await measure(b1, "offsetTop");

	// click button 2
	await b2.click();

	// label change
	await expect(b2).not.toHaveText("Button 2");

	const b2t = await measure(b2, "offsetTop");

	// click button 3
	await b3.click();

	// label change
	await expect(b3).not.toHaveText("Button 3");

	const b3t = await measure(b3, "offsetTop");

	// Wait timer change
	await page.waitForTimeout(1000);

	// click button 1 again
	await b1.click();

	// label change
	await expect(b1).not.toHaveText(b1text);

	// space in between shall remain
	await expect(measure(b1, "offsetTop")).toBe(b1t);
	await expect(measure(b2, "offsetTop")).toBe(b2t);
	await expect(measure(b3, "offsetTop")).toBe(b3t);
});
