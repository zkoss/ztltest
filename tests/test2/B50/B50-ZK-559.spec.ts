import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_559Test.scala.
test("B50-ZK-559", async ({ page }) => {
	await runZTL();
	const listbox = page.locator("zk=$listbox");
	const tabbox = page.locator("zk=$tabbox");
	const listboxBottom = (await measure(listbox, "height")) + (await measure(listbox, "offsetTop"));
	await expectEqualWithin(
		measure(tabbox, "offsetTop"),
		listboxBottom,
		14,
		"the gap between listbox and tabbox should not too large",
	);
});
