import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1823226Test.scala.
test("B30-1823226", async ({ page }) => {
	await runZTL(
		`<zk>
			Splitter can be dragged over hbox border.
			<window border="normal" width="800px" title="Case 1: hbox and splitter">
				<hbox height="100px" width="100%">
					cdacdacdacdacdaca
					<splitter id="hsplitter" collapse="none"/>
					cdacdacdacdacacsdc
				</hbox>
			</window></zk>`,
	);
	const hsplitter = page.locator("zk=$hsplitter");
	const cell = page.locator("zk=@box @label").first().locator("xpath=.."); // the cell of the text left of the splitter
	const width = await measure(cell, "width");
	await dragdropTo(hsplitter, { x: 1, y: 1 }, { x: -19, y: 1 });
	await expectEqualWithin(width - 20, measure(cell, "width"), 1);
	await dragdropTo(hsplitter, { x: 1, y: 1 }, { x: 21, y: 1 });
	await expectEqualWithin(width, measure(cell, "width"), 1);
});
