import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3914Test.scala.
test("B85-ZK-3914", async ({ page }) => {
	await runZTL();
	const testEmptyMessageWidth = async (emptyBody: Locator) => {
		await expectEqualWithin(measure(emptyBody, "width"), measure(emptyBody.locator("zk=td"), "width"), 2);
	};
	await testEmptyMessageWidth(page.locator("zk=.z-grid-emptybody"));
	await testEmptyMessageWidth(page.locator("zk=.z-listbox-emptybody"));
});
