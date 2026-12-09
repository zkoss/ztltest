import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1308Test.scala.
test("B65-ZK-1308", async ({ page }) => {
	await runZTL(
		`<window apply="org.zkoss.zktest.test2.B65_ZK_1308_1">
			You should see Super and Subclass without <label value="null" style="font-weight:bold"/> value.
			<separator/>
		</window>`,
	);
	await expect(
		page.locator("zk=.z-label:contains(Super):eq(1)"), // the composer's "Super: …" label
		"You should see Super and Subclass without 'null' value",
	).not.toContainText("null");
	await expect(
		page.locator("zk=.z-label:contains(Subclass):eq(1)"), // the composer's "Subclass: …" label
		"You should see Super and Subclass without 'null' value",
	).not.toContainText("null");
});
