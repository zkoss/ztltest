import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2056760Test.scala.
test("B30-2056760", async ({ page }) => {
	await runZTL(
		`<zk>
			Please click the "setWidth 350" button, then the width of each column of the listbox will recalculate.
			<listbox id="listbox" width="250px">
				<listhead sizable="true">
					<listheader label="name" sort="auto" />
					<listheader label="gender" sort="auto" />
				</listhead>
				<listitem>
					<listcell label="Mary" />
					<listcell label="FEMALE" />
				</listitem>
				<listitem>
					<listcell label="John" />
					<listcell label="MALE" />
				</listitem>
				<listitem>
					<listcell label="Jane" />
					<listcell label="FEMALE" />
				</listitem>
				<listitem>
					<listcell label="Henry" />
					<listcell label="MALE" />
				</listitem>
			</listbox>
			<button label="setWidth 350">
				<attribute name="onClick">listbox.setWidth("350px");</attribute>
			</button>
		</zk>`,
	);
	const listbox = page.locator("zk=@listbox");
	const listheader0 = page.locator("zk=@listheader:eq(0)");
	const listheader1 = page.locator("zk=@listheader:eq(1)");
	const listcell0 = page.locator("zk=@listcell:eq(0)");
	const listcell1 = page.locator("zk=@listcell:eq(1)");

	await expect(measure(listbox, "outerWidth")).toBe(250);
	const header = await measure(listheader0, "width");
	const header1 = await measure(listheader1, "width");
	const column = await measure(listcell0, "width");
	const column1 = await measure(listcell1, "width");
	await page.locator("zk=@button").click();
	await expect(measure(listbox, "outerWidth")).toBe(350);
	await expect.poll(async () => (await measure(listheader0, "width")) - header).toBe(50);
	await expect.poll(async () => (await measure(listheader1, "width")) - header1).toBe(50);
	await expect.poll(async () => (await measure(listcell0, "width")) - column).toBe(50);
	await expect.poll(async () => (await measure(listcell1, "width")) - column1).toBe(50);
});
