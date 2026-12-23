import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3039364Test.scala.
test("B50-3039364", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ul>
					<li>Click the "click" button, and a popup shall show up (IE).</li>
					<li>Click the "200px" button to enlarge the popup.</li>
					<li>Click the "100px" button to shrink the popup.</li>
				</ul>
			]]></html>
			<popup id="pop" width="100px" height="100px">
				<button label="100px" onClick='self.parent.height = "100px"' />
				<button label="200px" onClick='self.parent.height = "200px"' />
			</popup>
			<button label="click" onClick="pop.open(self);" />
			<separator height="100px" />
			<listbox mold="select" width="300px" />
		</zk>`,
	);
	const pop = page.locator("zk=$pop");
	await page.locator('zk=@button[label="click"]').click();
	await expect(pop).toBeVisible();
	await page.locator('zk=@button[label="200px"]').click();
	await expect(measure(pop, "outerHeight")).toBe(200);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
	await page.locator('zk=@button[label="100px"]').click();
	await expect(measure(pop, "outerHeight")).toBe(100);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
