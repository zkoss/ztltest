import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F70/F70_ZK_1721Test.scala.
test("F70-ZK-1721", async ({ page }) => {
	await runZTL(
		`<zk>
			Click the button it should redirect to F70-ZK-1721-1.zul correctly.
			<button label="redirect" onClick='Executions.getCurrent().sendRedirect("test2/F70-ZK-1721-1.zul", true)' />
		</zk>`,
	);
	await page.locator("zk=.z-button").click();
	await expect(
		page.locator("zk=.z-label:contains(Destination)"),
		"should redirect to F70-ZK-1721-1.zul correctly.",
	).toHaveCount(1);
});
