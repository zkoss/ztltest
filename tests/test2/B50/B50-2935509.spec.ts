import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2935509Test.scala.
test("B50-2935509", async ({ page }) => {
	await runZTL(
		`<window title="Test" width="610px">
			Click the button and the headers shall change (from 1 to 11, 2 to 22, and 3 to 33)
			<button id="btn" label="new columns">
				<attribute name="onClick">
					gg.getColumns().detach();
					Columns c = new Columns();
					c.appendChild(new Column("11",null,"100px"));
					c.appendChild(new Column("22",null,"150px"));
					c.appendChild(new Column("33"));
					gg.appendChild(c);
				</attribute>
			</button>
			<grid id="gg" width="600px">
				<columns>
					<column label="1" width="100px"/>
					<column label="2" width="150px"/>
					<column label="3"/>
				</columns>
				<rows>
					<row>
						<label value="foo1"/>
						<label value="foo2"/>
						<label value="foo3"/>
					</row>
				</rows>
			</grid>
		</window>`,
	);
	const gg = page.locator("zk=$gg");
	const columns = gg.locator("zkn=head").locator("zk=.z-columns").locator("zk=.z-column"); // the columns in its header

	await page.locator("zk=$btn").click();

	const checkHeader = (i: number, content: string) =>
		expect(columns.nth(i), "header " + (i + 1) + " should contains " + content).toContainText(content);

	await checkHeader(0, "11");
	await checkHeader(1, "22");
	await checkHeader(2, "33");
});
