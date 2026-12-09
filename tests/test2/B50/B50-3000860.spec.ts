import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3000860Test.scala.
test("B50-3000860", async ({ page }) => {
	await runZTL(
		`<tabbox>
			<tabs>
				<tab id="tab1"/>
				<tab label="tab2"/>
			</tabs>
			<tabpanels>
				<tabpanel/>
			</tabpanels>
		</tabbox>`,
	);
	await expect(measure(page.locator("zk=$tab1"), "outerHeight")).toBeGreaterThan(16);
});
