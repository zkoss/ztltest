import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2821745Test.scala.
test("B36-2821745", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript>
				String[] data = new String[10];
				for(int j=0; j &lt; data.length; ++j) {
					data[j] = "option "+j;
				}
				ListModel strset = new SimpleListModel(data);

			</zscript>
			<listbox id="list" width="200px" rows="10" onSelect='gb.open = true;' model="&#36;{strset}"></listbox>
			<groupbox id="gb" mold="3d" width="400px">
				<caption label="Quickly press on the Close Me button, and then select one item, the groupbox should open again!"/>
				<button label="Close Me" onClick="gb.open = false"/>
			</groupbox>
		</zk>`,
	);
	const content = page.locator("zk=@groupbox").locator("zk=.z-groupbox-content");
	await page.locator("zk=@button").click();
	await expect(content).toBeHidden(); // the click's change has arrived
	await page.locator("zk=@listcell:contains(option 5)").click();
	await expect(content).toHaveCSS("display", "block");
});
