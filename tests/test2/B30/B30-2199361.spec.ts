import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2199361Test.scala.
test("B30-2199361", async ({ page }) => {
	await runZTL();
	// Verify the existence of the "Hello, Initiator" label. Should be a count of 2 because of the explanation label
	await expect(
		page.locator("zk=.z-label:contains(Hello, Initiator)"),
		'The label "Hello, Initiator" should be visible above the separator',
	).toHaveCount(2);
});
