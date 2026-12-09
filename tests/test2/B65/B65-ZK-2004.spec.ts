import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_2004Test.scala.
test("B65-ZK-2004", async ({ page }) => {
	await runZTL(
		`<window title="Chosebox model replacement" border="normal" width="350px">
			<zscript><![CDATA[
				int i = 0;
				List list = Arrays.asList(new String[]{"AA", "BB", "CC", "DD", "EE"});
				ListModelList model = new ListModelList(list);
			]]></zscript>
			<label multiline="true">
		1. Choose "DD", "BB", "EE" in the box.
		2. Click replace button.
		3. The chosenbox should not contain selected items.
	</label>
			<chosenbox id="box" model="\${model}" width="200px"></chosenbox>
			<separator/>
			<button label="Replace">
				<attribute name="onClick"><![CDATA[
					List list = Arrays.asList(new String[]{"AA", "BB", "CC", "DD", "EE", "New" + i});
					i ++;
					box.setModel(new ListModelList(list));
				]]></attribute>
			</button>
		</window>`,
	);
	const wgt = page.locator("zk=.z-chosenbox");
	// its input: the box's centre can fall on a chosen item's remove button
	const inp = wgt.locator("zkn=inp");
	const pp = wgt.locator("zkn=pp"); // its popup
	const itemList = ["DD", "BB", "EE"];
	for (const item of itemList) {
		await inp.click();
		await waitResponse(); // the slide-down leaves no mark when it ends, and an option clicked during it can be lost
		await pp.locator(`zk=.z-chosenbox-option:contains(${item})`).click();
	}
	await page.locator("zk=.z-button").click();
	await expect(
		page.locator("zk=.z-chosenbox-item"),
		"The chosenbox should not contain selected items.",
	).toHaveCount(0);
});
