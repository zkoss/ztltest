import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z30/Z30_grid_0003Test.scala.
test("Z30-grid-0003", async ({ page }) => {
	await runZTL(
		`<zk xmlns:h="http://www.w3.org/1999/xhtml">
			<h:h3> Test Grid with paging</h:h3>
			<h:p>
				See if the sorted result printed in console is same as the data collection displayed in Browser.
			</h:p>
			<vbox>
				<toolbarbutton label="B30-1823959.zul" href="B30-1823959.zul"/>
				<toolbarbutton label="B30-1824604.zul" href="B30-1824604.zul"/>
			</vbox>
			<separator/>
			<zscript>
				import org.zkoss.zktest.util.*;
				import java.util.*;
				import org.zkoss.zul.*;

				ListModel strset = new org.zkoss.zktest.test2.grid.FakeListModel();
				Comparator asc = new RowLabelComparator(true),
				dsc = new RowLabelComparator(false);
			</zscript>
			<vbox>
				<button id="btn1" label="Invalidate Model" onClick="strset.invalidate()"/>
				<button id="btn2" label="Invalidate Grid" onClick="g.invalidate()"/>
				<grid id="g" mold="paging" model="\${strset}" width="400px" pageSize="13" activePage="10">
					<columns sizable="true">
						<column label="Type" sortAscending="\${asc}" sortDescending="\${dsc}"
							sortDirection="ascending"/>
					</columns>
				</grid>
			</vbox>
		</zk>`,
	);
	const btn1 = page.locator("zk=$btn1");
	const btn2 = page.locator("zk=$btn2");
	const g = page.locator("zk=$g");
	const paging = g.locator("zk=@paging");
	const rows = g.locator("zk=@rows");
	const first = paging.locator("zk=.z-paging-first");
	const prev = paging.locator("zk=.z-paging-previous");
	const next = paging.locator("zk=.z-paging-next");
	const last = paging.locator("zk=.z-paging-last");
	const firstLabel = firstChild(firstChild(rows)); // the first row's label
	await expect(attr(g, "width")).toBe("400px");
	await expect(nChildren(rows)).toBe(13);
	await expect(firstLabel).toHaveText("Option 130");
	await expect(prop(paging, "offsetHeight")).toBeGreaterThan(10);
	await expect(attr(paging, "activePage")).toBe(10);
	await btn1.click();
	await waitResponse(); // the checks below must see the reply
	await expect(attr(g, "width")).toBe("400px");
	await expect(nChildren(rows)).toBe(13);
	await expect(firstLabel).toHaveText("Option 130");
	await expect(prop(paging, "offsetHeight")).toBeGreaterThan(10);
	await expect(attr(paging, "activePage")).toBe(10);
	await btn2.click();
	await waitResponse(); // the checks below must see the reply
	await expect(attr(g, "width")).toBe("400px");
	await expect(nChildren(rows)).toBe(13);
	await expect(firstLabel).toHaveText("Option 130");
	await expect(prop(paging, "offsetHeight")).not.toBe(0);
	await expect(attr(paging, "activePage")).toBe(10);
	await first.click();
	await expect(firstLabel).toHaveText("Option 0"); // the click's change has arrived
	await expect(nChildren(rows)).toBe(13);
	await expect(firstLabel).toHaveText("Option 0");
	await expect(prop(paging, "offsetHeight")).toBeGreaterThan(10);
	await expect(attr(paging, "activePage")).toBe(0);
	await next.click();
	await expect(firstLabel).toHaveText("Option 13"); // the click's change has arrived
	await expect(nChildren(rows)).toBe(13);
	await expect(firstLabel).toHaveText("Option 13");
	await expect(prop(paging, "offsetHeight")).toBeGreaterThan(10);
	await expect(attr(paging, "activePage")).toBe(1);
	await prev.click();
	await expect(firstLabel).toHaveText("Option 0"); // the click's change has arrived
	await expect(nChildren(rows)).toBe(13);
	await expect(firstLabel).toHaveText("Option 0");
	await expect(prop(paging, "offsetHeight")).toBeGreaterThan(10);
	await expect(attr(paging, "activePage")).toBe(0);
	await last.click();
	await expect(nChildren(rows)).toBe(3);
	await expect(firstLabel).toHaveText("Option 9997");
	await expect(prop(paging, "offsetHeight")).toBeGreaterThan(10);
	await expect(attr(paging, "activePage")).toBe(769);
});
