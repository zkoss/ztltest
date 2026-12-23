import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_269Test.scala.
test("B50-ZK-269", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>1. Opera only</div>
			<div>2. The width of each Listheader should be exactly 50% of the whole Listbox width.</div>
			<listbox id="lb" width="200px">
				<listhead>
					<listheader id="lh" label="header1"/>
					<listheader id="lh2" label="header2"/>
				</listhead>
			</listbox>
		</zk>`,
	);
	const lbw = await measure(page.locator("zk=$lb"), "width");
	const lhw = await measure(page.locator("zk=$lh"), "outerWidth");
	const lhw2 = await measure(page.locator("zk=$lh2"), "outerWidth");
	await expectEqualWithin(lhw, lhw2, 1);
	await expectEqualWithin(lhw + lhw2, lbw, 1);
});
