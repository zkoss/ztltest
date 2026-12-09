import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_701_ListmodelTest.scala.
test("F60-ZK-701-Listmodel", async ({ page }) => {
	await runZTL(
		`<zk>
			<vbox id="vb">
				1. Please select one item on the list.
				<separator />
				2. Press the "Clone" button (it should not show any exception)
				<separator />
				3. Please select another item on the top list and then click the top head to sort it.
				<separator />
				4. The sorting and the selection cannot apply to the bottom list. (That is the feature)
				<button id="btn" label="Clone">
					<attribute name="onClick">{
						Object l = grid.clone();
						l.setId("dst" + ++cnt);
						vb.insertBefore(l, self);
					}</attribute>
				</button>
				<zscript><![CDATA[
					import org.zkoss.zk.ui.util.ComponentCloneListener;
					int cnt = 0;
					String[] data = new String[10];
					for (int i = 0; i < data.length; i++)
						data[i] = "option " + i;

					public class CloneableModel extends ListModelList implements ComponentCloneListener, Cloneable {
						public CloneableModel(String[] d) {
							super(d);
						}
						public Object willClone(Component comp) {
							return clone();
						}
					}
					CloneableModel model = new CloneableModel(data);
				]]></zscript>
				<listbox id="grid" model="\${model}" onSelect="">
					<listhead>
						<listheader label="column" sort="auto" />
					</listhead>
				</listbox>
			</vbox>
		</zk>`,
	);
	const btn = page.locator("zk=$btn");
	const grid = page.locator("zk=$grid");
	const selectItem = async (wgt: Locator, content: string) => {
		await wgt.locator(`zk=.z-listitem:contains(${content})`).click();
	};
	const isSelected = async (wgt: Locator, content: string, selected: boolean) => {
		if (selected) {
			await expect(
				wgt.locator(`zk=.z-listitem-selected:contains(${content})`),
				`The item contains ${content} should be selected`,
			).toHaveCount(1);
		} else {
			await expect(
				wgt.locator(`zk=.z-listitem-selected:contains(${content})`),
				`The item contains ${content} should not be selected`,
			).toHaveCount(0);
		}
	};
	const verifyOrder = async (wgt: Locator, content: string, order: number) => {
		await expect(
			prop(wgt.locator("zk=.z-listitem").nth(order), "innerHTML"),
			`The ${order} th element should contains ${content}`,
		).toContain(content);
	};
	await selectItem(grid, "option 3");
	await btn.click();
	const clonedGrid = page.locator("zk=.z-listbox").nth(0); // the clone, above the grid
	await expect(page.locator("zk=.z-listbox")).toHaveCount(2); // the click's change has arrived
	await isSelected(grid, "option 3", true);
	await isSelected(clonedGrid, "option 3", true);
	await selectItem(clonedGrid, "option 0");
	const clonedHeader = clonedGrid.locator("zk=.z-listheader:contains(column)").first();
	await clonedHeader.click();
	await waitResponse(); // the next sort must come after this sort's reply
	await clonedHeader.click();
	const clonedItems = clonedGrid.locator("zk=.z-listitem");
	await expect(clonedItems.first()).toContainText("option 9"); // the click's change has arrived
	await isSelected(grid, "option 0", false);
	await isSelected(clonedGrid, "option 0", true);
	await verifyOrder(grid, "option 0", 0);
	await verifyOrder(clonedGrid, "option 0", 9);
});
