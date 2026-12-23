import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2554Test.scala.
ignoreBrowsers("ios,android");
test("B70-ZK-2554", async ({ page }) => {
	await runZTL();
	const textbox = page.locator("zk=@textbox");
	await textbox.click({ button: "right" });
	await textbox.hover({ position: { x: 2, y: 2 } }); // the tooltip the right-click opened covers its middle
	await expect(page.locator("zk=.z-popup").first()).toBeAttached();
});
