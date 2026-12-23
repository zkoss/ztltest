import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1881553Test.scala.
test("B30-1881553", async ({ page }) => {
	await runZTL(
		`<window>
			The tabbox's height shall be changed accordingly.
			<tabbox id="t" width="400px">
				<tabs>
					<tab label="Tab 1"/>
					<tab label="Tab 2"/>
				</tabs>
				<tabpanels>
					<tabpanel>This is panel 1</tabpanel>
					<tabpanel>This is panel 2</tabpanel>
				</tabpanels>
			</tabbox>
			<button id="oneHd" label="100" onClick='t.height = "100px"'/>
			<button id="twoHd" label="200" onClick='t.height = "200px"'/>
			<button id="threeHd" label="300" onClick='t.height = "300px"'/>
		</window>`,
	);
	const t = page.locator("zk=$t");
	await page.locator("zk=$oneHd").click();
	await expectEqualWithin(100, measure(t, "height"), 2);
	await page.locator("zk=$twoHd").click();
	await expectEqualWithin(200, measure(t, "height"), 2);
	await page.locator("zk=$threeHd").click();
	await expectEqualWithin(300, measure(t, "height"), 2);
});
