import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3008291Test.scala.
test("B50-3008291", async ({ page }) => {
	await runZTL(
		`<zk>
			<window border="normal" width="200px">
				<button label="Remove" onClick='lbx.removeItemAt(0);' />
				<listbox id="lbx">
					<listhead>
						<listheader label="Label" />
					</listhead>
					<listitem label="3" />
					<listitem label="2" />
					<listitem label="1" />
					<listitem label="-" />
					<listitem label="-" selected="true" focus="true"/>
				</listbox>
			</window>
		</zk>`,
	);
	const lbx = page.locator("zk=$lbx");
	const body = lbx.locator("zkn=body"); // its scrolling area
	const cave = lbx.locator("zkn=cave"); // its rows' table
	const cell = page.locator('zk=@window @listcell[label="-"]:eq(1)'); // the second "-" item's cell
	await cell.click();
	for (let i = 0; i < 4; i++) await page.locator("zk=@button").click();
	await expect(page.locator("zk=@listitem")).toHaveCount(1); // the clicks' change has arrived
	await expectEqual(measure(body, "outerWidth"), measure(cave, "outerWidth"));
});
