import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3035847Test.scala.
test("B50-3035847", async ({ page }) => {
	await runZTL(
		`<zk>
			Click the drop-down button, and the combobox shall be detached.
			<separator/>
			Bug: the popup remains when combobox is detached.
			<separator/>
			<combobox id="cb" onOpen="self.detach()">
				<comboitem forEach="1,1,1,1,1,1,1" label="item" />
			</combobox>
		</zk>`,
	);
	await page.locator("zk=$cb").locator("zkn=btn").click(); // its drop-down button
	await expect(page.locator("zk=@comboitem")).toHaveCount(0);
});
