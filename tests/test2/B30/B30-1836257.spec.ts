import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1836257Test.scala.
test("B30-1836257", async ({ page }) => {
	await runZTL(
		`<window title="listbox demo" border="normal">
			[ 1836257 ] Click the Button. The stripe color should be correct.
			<listbox width="250px">
				<listhead sizable="true">
					<listheader label="name" sort="auto"/>
					<listheader label="gender" sort="auto"/>
				</listhead>
				<listitem>
					<listcell label="Mary"/>
					<listcell label="FEMALE"/>
				</listitem>
				<listitem id="row1">
					<listcell label="John"/>
					<listcell label="MALE"/>
				</listitem>
				<listitem>
					<listcell label="Jane"/>
					<listcell label="FEMALE"/>
				</listitem>
				<listitem >
					<listcell label="Henry"/>
					<listcell label="MALE"/>
				</listitem>
			</listbox>
			<button label="change" onClick='row1.visible = !row1.visible'/>
		</window>`,
	);
	const button = page.locator("zk=@button");
	const row1 = page.locator("zk=$row1");

	// Verify row stripe before hide row
	await expect(page.locator("zk=@listitem:eq(0)")).not.toContainClass("z-listbox-odd");
	await expect(page.locator("zk=@listitem:eq(1)")).toContainClass("z-listbox-odd");
	await expect(page.locator("zk=@listitem:eq(2)")).not.toContainClass("z-listbox-odd");
	await expect(page.locator("zk=@listitem:eq(3)")).toContainClass("z-listbox-odd");

	await button.click();
	// row1 must be invisible
	await expect(row1).toBeHidden();

	await expect(page.locator("zk=@listitem:eq(0)")).not.toContainClass("z-listbox-odd");
	await expect(page.locator("zk=@listitem:eq(1)")).toContainClass("z-listbox-odd");
	await expect(page.locator("zk=@listitem:eq(3)")).not.toContainClass("z-listbox-odd");

	// Verify row after row uhide
	await button.click();

	// row1 must be visible
	await expect(row1).toBeVisible();

	await expect(page.locator("zk=@listitem:eq(0)")).not.toContainClass("z-listbox-odd");
	await expect(page.locator("zk=@listitem:eq(1)")).toContainClass("z-listbox-odd");
	await expect(page.locator("zk=@listitem:eq(2)")).not.toContainClass("z-listbox-odd");
	await expect(page.locator("zk=@listitem:eq(3)")).toContainClass("z-listbox-odd");
});
