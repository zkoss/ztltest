import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_707_ListModelTest.scala.
test("B60-ZK-707-ListModel", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				String[] data = new String[10];
				for (int i = 0; i < data.length; i++)
					data[i] = "option_" + i;


				ListModelList model = new ListModelList(data);
			]]></zscript>
			1. Please test to select the listitem, the both listbox should be the same result. (test both checked/unchecked multiple)
			<checkbox id="cbx" label="Multiple Selections">
				<attribute name="onCheck">
					model.setMultiple(event.checked);

					// reset model
					gridOne.setModel(null);
					gridTwo.setModel(null);
					gridOne.setModel(model);
					gridTwo.setModel(model);
				</attribute>
			</checkbox>
			<separator/>
			2. Please click upon the head "Column" to sort it, the selection status and sorting
			function also affect the both listbox.
			<listbox id="gridOne" model="\${model}" checkmark="true" onSelect="">
				<listhead><listheader label="column" sort="auto"/></listhead>
			</listbox>

			<listbox id="gridTwo" model="\${model}" checkmark="true" onSelect="">
				<listhead><listheader label="column" sort="auto"/></listhead>
			</listbox>
		</zk>`,
	);
	const cbx = page.locator("zk=$cbx");
	const gridOne = page.locator("zk=$gridOne");
	const gridTwo = page.locator("zk=$gridTwo");

	const selectItem = async (wgt: Locator, content: string) => {
		await gridOne.locator(`zk=.z-listitem:contains(${content})`).click();
	};

	const verifySelected = async (content: string) => {
		await expect(
			gridOne.locator(`zk=.z-listitem-selected:contains(${content})`),
			`Both first grid and second grid select the ${content}`,
		).toHaveCount(1);
		await expect(
			gridTwo.locator(`zk=.z-listitem-selected:contains(${content})`),
			`Both first grid and second grid select the ${content}`,
		).toHaveCount(1);
	};

	const sort = async (wgt: Locator) => {
		await wgt.locator("zk=.z-listheader:contains(column)").click();
	};

	const checkOrder = async (content: string, order: number) => {
		await expect(
			prop(gridOne.locator("zk=.z-listitem").nth(order), "innerHTML"),
			`The item ${order} of first/second grid should contains${content}`,
		).toContain(content);

		await expect(
			prop(gridTwo.locator("zk=.z-listitem").nth(order), "innerHTML"),
			`The item ${order} of first/second grid should contains${content}`,
		).toContain(content);
	};

	await selectItem(gridOne, "option_1");
	await verifySelected("option_1");

	await selectItem(gridTwo, "option_3");
	await verifySelected("option_3");

	await selectItem(gridOne, "option_2");
	await verifySelected("option_2");

	await cbx.locator("zkn=cnt").click(); // its label
	await expect(gridOne.locator("zk=.z-listitem-checkbox").first()).toBeVisible(); // the click's change has arrived
	await selectItem(gridOne, "option_1");
	await selectItem(gridTwo, "option_5");
	await selectItem(gridOne, "option_4");
	await verifySelected("option_1");
	await verifySelected("option_2");
	await verifySelected("option_4");
	await verifySelected("option_5");

	// the first grid's sort arrow
	const sortIcon = gridOne.locator("zk=.z-listheader:contains(column)").locator("zkn=sort-icon");
	await sort(gridOne);
	await waitResponse(); // the next sort must come after this sort's reply
	await sort(gridOne);
	await checkOrder("option_9", 0);
	await checkOrder("option_8", 1);
	await checkOrder("option_7", 2);

	await sort(gridTwo);
	await checkOrder("option_0", 0);
	await checkOrder("option_1", 1);
	await checkOrder("option_2", 2);
});
