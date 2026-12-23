import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_4152Test.scala.
ignoreBrowsers("chrome,safari");
test("B86-ZK-4152", async ({ page }) => {
	await runZTL();
	const labels = page.locator("zk=.z-label");
	await dragAndDrop(labels.nth(1), { x: 5, y: 120 }); // "Drag me"
	await expect(getZKLog()).toBe("dropped: Drag me");
});
