import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1886788Test.scala.
test("B30-1886788", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>Grid rows not follow columns's widths when it has the auxhead component.</n:p>
			<grid height="100px">
				<auxhead>
					<auxheader label="Selecteds Items (Grid)" colspan="9"
						align="center" />
				</auxhead>
				<columns>
					<column id="column0" label="70px" width="70px" />
					<column id="column1" label="75px" width="75px" />
					<column id="column2" label="75px" width="75px" />
					<column id="column3" label="150px" width="150px" />
					<column id="column4" label="107px" width="107px" />
					<column id="column5" label="120px" width="120px" />
					<column id="column6" label="115px" width="115px" />
					<column id="column7" label="50px" width="50px" />
					<column id="column8" label="80px" width="80px" />
				</columns>
				<rows>
					<row>
						<label id="label0" value="1" />
						<label id="label1" value="2" />
						<label id="label2" value="3" />
						<label id="label3" value="4" />
						<label id="label4" value="5" />
						<label id="label5" value="6" />
						<label id="label6" value="7" />
						<label id="label7" value="8" />
						<label id="label8" value="9" />
					</row>
				</rows>
			</grid>
		</zk>`,
	);
	let w = firstChild(page.locator("zk=@row"));
	for (let i = 0; i < 9; i++) {
		const cell = w.locator("zkn=chdextr"); // the row's cell that holds the label
		await expectEqualWithin(measure(page.locator(`zk=$column${i}`), "width"), measure(cell, "width"), 5);
		w = nextSibling(w);
	}
});
