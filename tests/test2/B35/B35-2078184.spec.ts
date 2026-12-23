import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2078184Test.scala.
ignoreBrowsers("ios,android");
test("B35-2078184", async ({ page }) => {
	await runZTL(
		`<zk>
			<vbox>
				<label value="1.scroll down the scrollbar"/>
				<label value="2.click arrow-down button"/>
				<label value="3.the value should be decreased instead of increased"/>
			</vbox>
			<div id="div1" height="300px" style="overflow: scroll;position:relative" width="200px">
				<div height="400px">
					<div height="100px"/>
					<spinner id="sp1"/>
					<spinner id="sp2"/>
				</div>
			</div>
		</zk>`,
	);
	// Scroll down
	const div1 = page.locator("zk=$div1");
	await div1.hover();
	await page.mouse.wheel(0, 40);
	// click spinner1 button down
	const ds = page.locator("zk=$sp1");
	const dsInp = ds.locator("zkn=real"); // its input
	await ds.locator("zkn=btn-down").click(); // its down button
	await expect(dsInp).toHaveValue("-1");
	// click spinner again
	await ds.locator("zkn=btn-down").click();
	await expect(dsInp).toHaveValue("-2");
	// click spinner2 button down
	const ds2 = page.locator("zk=$sp2");
	const ds2Inp = ds2.locator("zkn=real"); // its input
	await ds2.locator("zkn=btn-down").click(); // its down button
	await expect(ds2Inp).toHaveValue("-1");
	// click spinner again
	await ds2.locator("zkn=btn-down").click();
	await expect(ds2Inp).toHaveValue("-2");
});
