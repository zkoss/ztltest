import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2645Test.scala.
test("B70-ZK-2645", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				ListModelList model = new ListModelList();
				for (int j = 1; j < 201; ++j) {
					model.add("" + j);
				}
				void reset() {
					model.clear();
					for (int j = 1; j < 201; ++j) {
						model.add("" + j);
					}
				}
			]]></zscript>
			<label multiline="true">
    1. Scroll the listbox to most bottom.
    2. Click "Reset" button.
    The listbox scroll position go back to top most but the data didn't show.
    This issue only happened when ROD enabled.
    </label>
			<window>
				<button label="Reset" onClick="reset()" />
				<listbox width="100%" height="400px" model="\${model}">
					<custom-attributes org.zkoss.zul.listbox.rod="true" />
					<listhead>
						<listheader label="A" />
					</listhead>
				</listbox>
			</window>
		</zk>`,
	);
	const listbox = page.locator("zk=@listbox");

	await verScroll(listbox, 1);
	await page.locator("zk=@button").click();
	const body = page.locator("zk=.z-listbox-body");
	// its first child, the top pad that stands for the rows above those rendered
	await expect(body.locator(":scope > *").first()).toHaveCSS("display", "none");
});
