import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1963547Test.scala.
test("B30-1963547", async ({ page }) => {
	await runZTL(
		`<zk>
			It is true, if don't have any JS error after you go through the following steps
			<vbox>
				<listbox width="250px" id="list">
					<listhead/>
				</listbox>
				<button label="Click Me Three Times" onClick='new Listitem("WithListhead").parent=list;'/>

				<listbox width="250px" id="list1">
					<listfoot/>
				</listbox>
				<button label="Click Me Three Times"  onClick='new Listitem("WithListfoot").parent=list1;'/>
				<listbox width="250px" id="list2" mold="paging"/>
				<button label="Click Me Three Times"  onClick='new Listitem("OnlyPaging").parent=list2;'/>
			</vbox>
		</zk>`,
	);
	await page.locator("zk=@button:eq(0)").click(); // the button below the Listbox with a listhead
	await expect(page.locator("zk=$list")).toContainText("WithListhead"); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
	await page.locator("zk=@button:eq(1)").click(); // the button below the Listbox with a listfoot
	await expect(page.locator("zk=$list1")).toContainText("WithListfoot"); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
	await page.locator("zk=@button:eq(2)").click(); // the button below the paging Listbox
	await expect(page.locator("zk=$list2")).toContainText("OnlyPaging"); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
