import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2150566Test.scala.
test("B35-2150566", async ({ page }) => {
	await runZTL(
		`<zk>
			<listbox width="200px">
				<listgroup label="Listgroup" id="lg"/>
				<listitem label="Listitem"/>
			</listbox>
			<button label="After click me, and then click the 'open/close' icon should be open/close well"
				onClick='lg.label="test"'/>
		</zk>`,
	);
	const listgroup = page.locator("zk=@listgroup");
	const cell = page.locator("zk=@listitem @listcell");
	await page.locator("zk=@button").click();
	await expect(listgroup).toContainText("test"); // the click's change has arrived
	await expect(cell).toBeVisible();
	await listgroup.locator("zkn=img").click(); // its open/close icon
	await expect(cell).toBeHidden();
});
