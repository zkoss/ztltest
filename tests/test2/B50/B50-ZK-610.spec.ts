import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_610Test.scala.
test("B50-ZK-610", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript>
				import org.zkoss.zktest.util.Person;
				Person[] ps = new Person[] {
					new Person("A1", "B1"), new Person("A2", "B2"), new Person(null, null)
				};
				ListModelList model = new ListModelList(ps);
				RowRenderer ren = new RowRenderer() {
					public void render(Row row, Object value, int index) {
						String fn = ((Person) value).getFirstName();
						row.appendChild(new Label(fn == null ? "(null)" : fn));
					}
				};
			</zscript>
			<div>
				Click on the Column to sort several times. If (null) always stay at the first row, it is a bug.
			</div>
			<grid id="grid" model="\${model}" rowRenderer="\${ren}">
				<columns id="columns">
					<column sort='auto(firstName)'>Column</column>
				</columns>
			</grid>
		</zk>`,
	);
	const columns = page.locator("zk=$columns");
	const cell = page.locator("zk=$grid").locator("zk=.z-row:contains((null))");

	await columns.click({ position: { x: 5, y: 5 } });
	await expect(page.locator("zk=.z-row")).toHaveText(["(null)", "A1", "A2"]); // the click's change has arrived
	let offset = await measure(cell, "positionTop");

	const sortThenVerify = async () => {
		await firstChild(columns).click({ position: { x: 5, y: 5 } });

		await expect(measure(cell, "positionTop"), "the position should changed after sort").not.toBe(offset);
		offset = await measure(cell, "positionTop");
	};

	await sortThenVerify();
	await sortThenVerify();
	await sortThenVerify();
	await sortThenVerify();
});
