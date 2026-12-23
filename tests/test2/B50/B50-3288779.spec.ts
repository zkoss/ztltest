import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3288779Test.scala.
test("B50-3288779", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click "model1 button".</li>
					<li>Click header twice.</li>
					<li>The Grid shall be sorted well.</li>
					<li>Click "model2 button".</li>
					<li>Click header twice.</li>
					<li>It shall not appear any error, and the Grid shall be sorted well.</li>
				</ol>
			]]></html>
			<zscript><![CDATA[
				import org.zkoss.zul.*;
				import java.util.*;
				public class Person {
					private String name;

					public Person(String name) {
						this.name = name;
					}

					public void setName(String name) {
						this.name = name;
					}

					public String getName() {
						return name;
					}
				}
				List list = new ArrayList();
				list.add(new Person("Jimmy"));
				list.add(new Person("Katrina"));
				ListModel model1 = new ListModelList(list);
				list = new ArrayList();
				list.add(new String[] { "Jimmy" });
				list.add(new String[] { "Katrina" });
				ListModel model2 = new ListModelList(list);
				void model1() {
					grid.model = null;
					col.setSort("auto(name)");
					grid.rowRenderer = new RowRenderer() {
						public void render(Row row, Object data, int index) throws Exception {
							row.appendChild(new Label(((Person) data).getName()));
						}
					};
					grid.model = model1;
				}
				void model2() {
					grid.model = null;
					col.setSort("auto(0)");
					grid.rowRenderer = new RowRenderer() {
						public void render(Row row, Object data, int index) throws Exception {
							row.appendChild(new Label(((String[]) data)[0]));
						}
					};
					grid.model = model2;
				}
			]]></zscript>
			<button label="model1" onClick="model1();" />
			<button label="model2" onClick="model2();" />
			<grid id="grid" width="300px">
				<columns>
					<column id="col" label="column" />
				</columns>
			</grid>
		</zk>`,
	);
	const col = page.locator("zk=@column");
	const sortIcon = col.locator("zkn=sort-icon"); // its sort icon
	await page.locator("zk=@button:eq(0)").click();
	await expect(page.locator("zk=@row")).toHaveCount(2); // the click's change has arrived
	await col.click();
	await waitResponse(); // the next click must come after this sort's reply
	await col.click();
	await expect(page.locator("zk=.z-row:eq(0)")).toHaveText("Katrina");
	await expect(page.locator("zk=.z-row:eq(1)")).toHaveText("Jimmy");
	await page.locator("zk=@button:eq(1)").click();
	await col.click();
	await waitResponse(); // the next click must come after this sort's reply
	await col.click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
	await expect(page.locator("zk=.z-row:eq(0)")).toHaveText("Katrina");
	await expect(page.locator("zk=.z-row:eq(1)")).toHaveText("Jimmy");
});
