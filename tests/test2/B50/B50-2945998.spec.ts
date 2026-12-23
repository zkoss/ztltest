import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2945998Test.scala.
test("B50-2945998", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript>
				Label x = new Label();
			</zscript>
			<window id="mywin" border="normal">
				<custom-attributes a="\${x}"/>
				A window
			</window>
			Click
			<button label="test" onClick="new Div().appendChild(mywin)"/>
			and you shall see the above window disappears
		</zk>`,
	);
	const mywin = page.locator("zk=$mywin");
	await expect(mywin).toHaveCount(1);
	await page.locator("zk=@button").click();
	await expect(mywin).toHaveCount(0);
});
