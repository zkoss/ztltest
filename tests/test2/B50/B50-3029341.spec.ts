import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3029341Test.scala.
test("B50-3029341", async ({ page }) => {
	await runZTL(
		`<zk>
			<html>
				<![CDATA[
					<ol>
						<li>Click "a link"</li>
						<li>Check the row of the listbox will not be selected</li>
					</ol>
				]]>
			</html>
			<listbox width="300px">
				<listitem>
					<listcell>
						<a label="a link" />
					</listcell>
					<listcell>
						<button label="button" />
					</listcell>
				</listitem>
				<listitem label="second item" />
			</listbox>
		</zk>`,
	);
	await page.locator("zk=@a").click();
	await waitResponse(); // the checks below must see the reply
	await expect(page.locator("zk=@listitem:eq(1)")).not.toContainClass("z-listitem-selected"); // "second item"
	await expect(page.locator("zk=.z-listitem-selected")).toHaveCount(0);
});
