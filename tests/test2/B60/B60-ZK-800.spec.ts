import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_800Test.scala.
test("B60-ZK-800", async ({ page }) => {
	await runZTL(
		`<zk><vlayout>
			<html>You shall see a hyper link below having a label (Link) and an image</html>
			<a label="Link"><image src="/img/inet.png"/></a>
		</vlayout></zk>`,
	);
	await expect(page.locator("zk=.z-a:contains(Link)")).toHaveCount(1);
	await expect(page.locator("zk=.z-image").locator("xpath=..")).toHaveJSProperty("tagName", "A");
});
