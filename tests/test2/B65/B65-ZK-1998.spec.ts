import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1998Test.scala.
test("B65-ZK-1998", async ({ page }) => {
	await runZTL(
		`<zk>
			Should see checkbox in Header is checked.
			<window apply="org.zkoss.zktest.test2.B65_ZK_1998Composer">
				<listbox id="listbox">
					<listhead>
						<listheader label="Category" />
						<listheader label="Name" />
						<listheader label="Top Nutrients" />
					</listhead>
				</listbox>
			</window>
		</zk>`,
	);
	await expect(
		page.locator("zk=.z-listheader-checkable.z-listheader-checked"),
		"Should see checkbox in Header is checked.",
	).toHaveCount(1);
});
