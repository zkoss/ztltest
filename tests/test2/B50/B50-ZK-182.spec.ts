import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_182Test.scala.
test("B50-ZK-182", async ({ page }) => {
	await runZTL(
		`<zk>
			<separator/>
			1.click "add frozen"
			<separator/>
			2.click "delete frozen"
			<separator/>
			drag the horizontal scrollbar, see if the column header scroll as the content
			<separator/>
			If not, it's bug

			<separator/>
			<button id="btn1" label="add Frozen ">
				<attribute name="onClick"><![CDATA[
					Frozen fz = new Frozen();
					fz.setColumns(1);
					grid.appendChild(fz);
				]]></attribute>
			</button>
			<button id="btn2" label="delete Frozen ">
				<attribute name="onClick"><![CDATA[
					grid.getFrozen().detach();
				]]></attribute>
			</button>
			<grid id="grid" width="250px">
				<columns>
					<column label="column \${each}" forEach="1,2,3,4,5"
						width="100px" />
				</columns>
				<rows>
					<row forEach="1,2,3,4,5">
						<label value="item \${each}" forEach="1,2,3,4,5" />
					</row>
				</rows>
			</grid>
		</zk>`,
	);
	const btn1 = page.locator("zk=$btn1");
	const btn2 = page.locator("zk=$btn2");
	const grid = page.locator("zk=$grid");
	const frozen = grid.locator("zk=@frozen"); // the one "add Frozen" adds
	const body = grid.locator("zkn=body"); // its scrolling area
	const head = grid.locator("zkn=head"); // its header row area
	await btn1.click();
	await expect(frozen).toBeAttached();
	await btn2.click();
	await expect(frozen).not.toBeAttached();
	for (let i = 0; i < 6; i++) {
		await horScroll(grid, i * 0.15);
		await expectEqual(measure(body, "scrollLeft"), measure(head, "scrollLeft"));
	}
});
