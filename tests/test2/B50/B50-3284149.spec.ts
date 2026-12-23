import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3284149Test.scala.
test("B50-3284149", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Open the datebox.</li>
					<li>Click the timebox in datebox popup.</li>
					<li>The time shall not changed.</li>
				</ol>
			]]></html>
			<datebox format="yyyy-MM-dd HH:mm:ss" readonly="true"/>
		</zk>`,
	);
	await page.locator("zk=@datebox").locator("zkn=btn").click(); // its drop-down button
	const inp = page.locator("zk=.z-timebox").locator("zkn=real"); // the input of the Timebox in the popup
	const x = await inp.inputValue();
	await page.waitForTimeout(1_100); // the time shown changes only by the second
	await inp.click(); // as the page asks: a click, which the read-only Datebox also gets
	await expect(inp).toHaveValue(x);
});
