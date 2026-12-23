import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_2019Test.scala.
test("B65-ZK-2019", async ({ page }) => {
	await runZTL();
	const cb = page.locator("zk=.z-chosenbox");
	await cb.locator("zkn=inp").pressSequentially("oh"); // its input
	const adam = page.locator("zk=.z-chosenbox-option:contains(adam@company.org)");
	await expect(adam).toHaveCount(0); // the search's result has arrived
	await expect(
		page.locator("zk=.z-chosenbox-option:contains(john@company.org)"),
		"Your will see 'John (john@company.org)' option.",
	).toHaveCount(1);
});
