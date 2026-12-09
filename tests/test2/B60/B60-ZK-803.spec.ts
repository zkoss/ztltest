import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_803Test.scala.
test("B60-ZK-803", async ({ page }) => {
	await runZTL();
	const mary = page.locator("zk=.z-listcell:contains(Mary)");
	const john = page.locator("zk=.z-listcell:contains(John)");
	const jane = page.locator("zk=.z-listcell:contains(Jane)");
	const log = getZKLog();
	// step 1
	await mary.click();
	await john.click();
	// step 2
	await dragAndDrop(mary, { x: 120, y: 20 });
	await expect(log, "should see two selected items dragged.").toContain("Mary");
	await expect(log, "should see two selected items dragged.").toContain("John");
	await closeZKLog();
	// step 3
	await dragAndDrop(jane, { x: 120, y: 20 });
	await expect(log, "should see only third item dragged.").toContain("Jane");
	await expect(log, "should see only third item dragged.").toContain(">>>1");
});
