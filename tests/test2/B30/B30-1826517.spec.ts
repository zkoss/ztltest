import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1826517Test.scala.
test("B30-1826517", async ({ page }) => {
	await runZTL(
		`<zk>

			<div>This case we need to make sure the column width is same after set visiable false.</div>
			<div> 1. click the button , and check the width . </div>
			<listbox width="400px">
				<listhead id="hd" sizable="true" visible="false">
					<listheader width="50px" label="name" sort="auto"/>
					<listheader label="Column2" sort="auto"/>
				</listhead>
				<listitem>
					<listcell label="Mary"/>
					<listcell label="FEMALE"/>
				</listitem>
				<listitem>
					<listcell label="John"/>
					<listcell label="MALE"/>
				</listitem>
			</listbox>
			<button label="visible" onClick='hd.visible = !hd.visible'/>
		</zk>`,
	);
	const listhead = page.locator("zk=@listhead");
	const cell0 = page.locator("zk=@listcell").nth(0); // "Mary"
	const cell1 = page.locator("zk=@listcell").nth(1); // "FEMALE"
	const button = page.locator("zk=@button");
	await expect(listhead).toBeHidden();
	const width1 = await measure(cell0, "outerWidth");
	const width2 = await measure(cell1, "outerWidth");
	await button.click();
	await expect(listhead).toBeVisible();
	await expectEqualWithin(width1, measure(cell0, "outerWidth"), 1);
	await expectEqualWithin(width1, measure(page.locator("zk=@listheader").nth(0), "outerWidth"), 1); // "name"
	await expectEqualWithin(width2, measure(cell1, "outerWidth"), 1);
	await expectEqualWithin(width2, measure(page.locator("zk=@listheader").nth(1), "outerWidth"), 1); // "Column2"
	await button.click();
	await expect(listhead).toBeHidden();
	await expectEqualWithin(width1, measure(cell0, "outerWidth"), 1);
	await expectEqualWithin(width2, measure(cell1, "outerWidth"), 1);
});
