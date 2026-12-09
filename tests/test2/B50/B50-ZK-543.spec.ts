import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_543Test.scala.
test("B50-ZK-543", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>There should no extra space below the last row of the listbox.</div>
			<listbox id="listbox" width="400px" sizedByContent="true"
				rows="3">
				<listhead >
					<listheader label="Test" />
				</listhead>
				<listitem>
					<listcell>
						<label value="1" />
					</listcell>
					<listcell>
						<label value="DEQU8978163" />
					</listcell>
				</listitem>
				<listitem>
					<listcell>
						<label value="11-Oct-25 1929" />
					</listcell>
					<listcell>
						<label value="DEQU8978163" />
					</listcell>
				</listitem>
				<listitem>
					<listcell>
						<label value="11-Oct-25 1929" />
					</listcell>
					<listcell>
						<label value="TBBS15243100" />
					</listcell>
					<listcell>
						<label value="APLxzxzxzxzxz" />
					</listcell>
					<listcell>
						<label value="V152sfsfs" />
					</listcell>
					<listcell>
						<label value="V152" />
					</listcell>
					<listcell>
						<label value="Export" />
					</listcell>
				</listitem>
			</listbox>
		</zk>`,
	);
	const listbox = page.locator("zk=$listbox");
	const body = listbox.locator("zkn=body"); // its scrolling area
	const cave = listbox.locator("zkn=cave"); // the table of its rows
	// IE may have few pixel below
	await expectEqualWithin(
		measure(body, "outerHeight"),
		measure(cave, "outerHeight"),
		2,
		"the body height should equal to cave height",
	);
});
