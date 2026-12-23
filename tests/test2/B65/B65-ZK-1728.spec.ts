import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1728Test.scala.
test("B65-ZK-1728", async ({ page }) => {
	await runZTL(
		`<zk>
			when you key up or down in combobox, you should not see 'test1' or 'test2'
			<combobox>
				<comboitem label="test1" visible="false" />
				<comboitem label="test2" visible="false" />
			</combobox>
		</zk>`,
	);
	const real = page.locator("zk=.z-combobox").locator("zkn=real"); // its input
	await real.press("ArrowUp");
	await real.press("ArrowDown");

	await expect(page.locator("zk=.z-comboitem:contains(test1)"), "you should not see 'test1' or 'test2'").toBeHidden();
});
