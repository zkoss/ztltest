import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3357641Test.scala.
test("B50-3357641", async ({ page }) => {
	await runZTL(
		`<zk xmlns:w="http://www.zkoss.org/2005/zk/client">
			Please scroll to the middle of the list, and click the buttom "Run Bug (make a..."
			<separator/>
			You should see there lists "Second items0" ~ "Second items4" only
			<zscript><![CDATA[
				import java.util.ArrayList;
				import java.util.List;

				import org.zkoss.zk.ui.Component;
				import org.zkoss.zk.ui.util.GenericForwardComposer;
				import org.zkoss.zul.ListModelList;
				import org.zkoss.zul.Listbox;
				import org.zkoss.zul.Listcell;
				import org.zkoss.zul.Listitem;
				import org.zkoss.zul.ListitemRenderer;

				public class ListboxControl extends GenericForwardComposer {

					Listbox testListbox;
					public void doAfterCompose(Component comp) throws Exception {
						super.doAfterCompose(comp);

						testListbox.setItemRenderer(new ListitemRenderer() {


							public void render(Listitem arg0, Object arg1, int index) throws Exception {
								arg0.setValue(arg1);

								DummyItem di = (DummyItem) arg1;

								Listcell lc = new Listcell();

								lc.setLabel(di.getTest());

								lc.setParent(arg0);
							}
						});

						List ditems = generateDummyItems("First items", 500);

						ListModelList lstModelList = new ListModelList(ditems);

						testListbox.setModel(lstModelList);

					}

					public void onClick$btnNewModel() {
						List ditems = generateDummyItems("Second items", 5);

						ListModelList lstModelList = new ListModelList(ditems);

						testListbox.setModel(lstModelList);
					}

					public static List generateDummyItems(String prefix, int size) {

						List newList = new ArrayList();

						for (int i = 0; i < size; i++) {
							newList.add(new DummyItem(prefix + i));
						}
						return newList;
					}

					public static class DummyItem {
						protected String test;

						public DummyItem() {

						}

						public DummyItem(String test) {
							setTest(test);
						}

						public String getTest() {
							return test;
						}

						public void setTest(String test) {
							this.test = test;
						}

					}

				}
			]]></zscript>
			<window id="win" border="none" apply="ListboxControl">
				<custom-attributes org.zkoss.zul.listbox.rod="true"/>
				<listbox checkmark="true" multiple="true" id="testListbox" height="400px" width="800px">
					<listhead sizable="true">
						<listheader label="Test"/>
					</listhead>
				</listbox>

				<button id="btnNewModel" label="Run Bug (make a scroll to the middle first)"/>
			</window>
		</zk>`,
	);
	const testListbox = page.locator("zk=$testListbox");
	const btnNewModel = page.locator("zk=$btnNewModel");
	const cells = testListbox.locator("zkn=rows").locator("zk=.z-listcell"); // the cells of its rows

	await verScroll(testListbox, 0.5);
	await waitResponse(); // ZK reports the scroll position 300 ms after a scroll; a redraw before then undoes it
	await btnNewModel.click();
	await expect(testListbox).toContainText("Second items"); // the click's change has arrived

	for (let i = 0; i < 5; i++) {
		await expect(cells.nth(i)).toContainText("items" + i);
	}
	await expect(cells.nth(5)).toHaveCount(0);
});
