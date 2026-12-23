import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1626Test.scala.
test("B65-ZK-1626", async ({ page }) => {
	await runZTL(
		`<zk>
			You should only see "Visible row" below this line. Otherwise, that's a bug.
			<separator/>
			<n:table xmlns:n="native">
				<n:tr>
					<n:td n:colspan="2">Visible row</n:td>
				</n:tr>
				<n:tr if="false">
					<n:td>Name</n:td>
					<n:td>
						<textbox value="Invisible"/>
					</n:td>
				</n:tr>
			</n:table></zk>`,
	);
	await expect(
		page.locator("zk=td:contains(Visible row)"),
		"You should only see 'Visible row' below this line.",
	).toHaveCount(1);
	await expect(page.locator("zk=.z-textbox"), "You should only see 'Visible row' below this line.").toHaveCount(0);
});
