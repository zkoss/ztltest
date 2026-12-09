import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_2028Test.scala.
test("B65-ZK-2028", async ({ page }) => {
	await runZTL(
		`<window title="Chosenbox Deletion with ListSubModel" border="normal" width="500px" height="200px">
			<zscript><![CDATA[
				import java.util.ArrayList;
				import org.zkoss.zul.*;
				ArrayList list = new ArrayList();
				list.add("apple");
				list.add("book");
				list.add("cake");
				list.add("ding");
				ListSubModel model = ListModels.toListSubModel(new ListModelList(list));
			]]></zscript>
			<label multiline="true">
		1. Choose "book", "apple", "cake".
		2. Delete "cake"
		3. "book" and "apple" should still be selected.
	</label>
			<separator/>
			<chosenbox id="cb" width="300px" model="\${model}"/>
		</window>`,
	);
	const inp = page.locator("zk=.z-chosenbox").locator("zkn=inp"); // its input
	const options = page.locator("zk=.z-chosenbox-option");
	const list = ["book", "apple", "cake"];
	for (const item of list) {
		await inp.pressSequentially(item);
		await expect(options).toHaveText([item]); // the search's result has arrived
		await inp.press("Enter");
	}
	await page.locator("zk=.z-chosenbox-item:contains(cake) .z-chosenbox-delete").click();
	await waitResponse(); // the checks below must see the reply
	await expect(
		page.locator("zk=.z-chosenbox-item:contains(apple)"),
		"'book' and 'apple' should still be selected.",
	).toHaveCount(1);
	await expect(
		page.locator("zk=.z-chosenbox-item:contains(book)"),
		"'book' and 'apple' should still be selected.",
	).toHaveCount(1);
});
