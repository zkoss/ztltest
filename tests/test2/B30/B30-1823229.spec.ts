import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1823229Test.scala.
test("B30-1823229", async ({ page }) => {
	await runZTL(
		`<zk>
			Splitter- The image of bar isn't updated, when dynamically call setCollapse method.
			<window border="normal" width="800px" title="Case 1: hbox and splitter">
				<hbox height="100px" width="100%">
					cdacdacdacdacdaca
					<splitter id="hsplitter" collapse="none"/>
					cdacdacdacdacacsdc
				</hbox>
				<label id="d" />
				<radiogroup>
					<attribute name="onCheck">
						hsplitter.setCollapse(self.selectedItem.label);
						d.setValue("Collapse: "+self.selectedItem.label);
					</attribute>
					<radio id="r1" selected="true" label="none"/>
					<radio id="r2" label="before"/>
					<radio id="r3" label="after"/>
				</radiogroup>
			</window>
		</zk>`,
	);
	const icon = page.locator("zk=$hsplitter").locator("zkn=icon"); // the splitter's arrow
	await expect(icon).toBeHidden();
	await page.locator("zk=$r2").locator("zkn=real").click(); // its input
	await expect(icon).toBeVisible();
	await expect(icon).toContainClass("z-icon-caret-left");
	await page.locator("zk=$r3").locator("zkn=real").click(); // its input
	await expect(page.locator("zk=$d")).toHaveText("Collapse: after"); // the click's change has arrived
	await expect(icon).toBeVisible();
	await expect(icon).not.toContainClass("z-icon-caret-left");
	await expect(icon).toContainClass("z-icon-caret-right");
	await page.locator("zk=$r1").locator("zkn=real").click(); // its input
	await expect(icon).toBeHidden();
});
