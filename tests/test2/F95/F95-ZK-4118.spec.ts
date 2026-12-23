import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F95/F95_ZK_4118Test.scala.
ignoreBrowsers("chrome,ff,safari");
ignoreBrowsers("ios,android", "the page shows Edge's version, which only Edge has");
test("F95-ZK-4118", async ({ page }) => {
	await runZTL();
	const log = getZKLog();
	await expect(log).not.toBe(""); // the page's log line has arrived
	await expect(log).not.toContain("zk.edge: false");
	await expect(log).toContain("zk.edge_legacy: false");
	const resultLabel = async () => (await prop(page.locator("zk=$result"), "innerHTML")).trim();
	await expect.poll(resultLabel).not.toContain("edge: , edge_legacy:");
	await expect.poll(resultLabel).not.toContain("edge_legacy: ");
});
