import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_630Test.scala.
test("B50-ZK-630", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>You should see no Java Exception</div>
			<doublespinner id="db" value="1" constraint="no negative" />
			<zscript>
				db.getValue();
			</zscript>
		</zk>`,
	);
	const db = page.locator("zk=$db");

	await expect(db, "page should rendered well").toHaveCount(1);
	await expect(page.locator("zk=.z-window-modal"), "should no exception").toHaveCount(0);
});
