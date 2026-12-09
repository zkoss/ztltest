import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2936294Test.scala.
test("B50-2936294", async ({ page }) => {
	await runZTL(
		`<zk>
			<listbox id="listbox">
				<listitem label="listitem 1"/>
				<listitem label="listitem 2" selected="true"/>
			</listbox>
			<button id="btn" label="Click Me to clear the selection" onClick='listbox.setSelectedItem(null)'/>
		</zk>`,
	);
	await expect(page.locator("zk=.z-listitem-selected")).toHaveCount(1);
	await page.locator("zk=$btn").click();
	await expect(page.locator("zk=.z-listitem-selected")).toHaveCount(0);
});
