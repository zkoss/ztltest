import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1664Test.scala.
test("B65-ZK-1664", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				import java.util.ArrayList;
				import org.zkoss.zul.*;
				ArrayList list = new ArrayList();
				for (int i = 0; i < 10; i++) {
					list.add("row " + i);
				}
				ListSubModel model = ListModels.toListSubModel(new ListModelList(list));
			]]></zscript>
			<label multiline="true">
	1. Type 'r' in the input chosenbox, and select any one from drop down list.
	2. Type 'r' again, if you don't see the drop down list, it is a bug.
	</label>
			<chosenbox id="lbxThree" width="300px" model="\${model}"
				emptyMessage=" Please select some items."
				noResultsText=" No such item - {0} - and it is already in the model."
				createMessage=" No such item -{0} - but it is not in model either, you can try to create it.">
			</chosenbox>
		</zk>`,
	);
	const clickAndType = async () => {
		const chosenbox = page.locator("zk=.z-chosenbox-input");
		await chosenbox.click();
		await chosenbox.pressSequentially("r");
		await waitResponse(); // the next step needs the search's reply and the slide-down's end, which leave no mark
	};

	await clickAndType();

	await page.locator("zk=.z-chosenbox-option:contains(row 4)").click();

	await clickAndType();

	await expect(
		page.locator("zk=.z-chosenbox-option:contains(row 6)"),
		"you should see the drop down list",
	).toHaveCount(1);
});
