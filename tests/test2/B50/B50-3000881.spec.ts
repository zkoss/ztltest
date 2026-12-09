import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3000881Test.scala.
test("B50-3000881", async ({ page }) => {
	await runZTL(
		`<hbox>
			<tabbox>
				<tabs>
					<tab label="tab1" />
					<tab label="tab2" />
					<tab label="tab3" />
				</tabs>
				<tabpanels>
					<tabpanel />
					<tabpanel />
					<tabpanel />
				</tabpanels>
			</tabbox>
		</hbox>`,
	);
	await expect(measure(page.locator("zk=@tabbox"), "outerWidth")).not.toBeGreaterThan(5000);
});
