import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2926939Test.scala.
test("B50-2926939", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click page button</li>
					<li>Check the number <b>inside dialog</b>, the left hand side number shall equal to the right hand side number</li>
				</ol>
			]]></html>
			Please check the paging number to see the result that the both number should be the same.
			<paging mold="os" pageSize="10" totalSize="100" onPaging='alert(event.getActivePage() + " : " + self.getActivePage());'/>
		</zk>`,
	);
	for (let i = 2; i < 11; i++) {
		await page.locator("zk=.z-paging-button:contains(" + i + ")").click();
		const x = i - 1;
		await expect(page.locator("zk=.z-messagebox-window .z-label")).toHaveText(x + " : " + x);
		await page.locator("zk=.z-messagebox-window .z-button").click();
	}
});
