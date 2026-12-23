import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2889323Test.scala.
test("B36-2889323", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">

			<n:div>

				<listbox/>

				<button label="Press me, it cannot display an error message." onClick='alert("Working, no bug!")'/>
			</n:div>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await expect(page.locator('zk=@window[title="ZK Test"]')).toBeVisible(); // ZK's alert has arrived
	await expect(page.locator("zk=.z-messagegbox-error")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
