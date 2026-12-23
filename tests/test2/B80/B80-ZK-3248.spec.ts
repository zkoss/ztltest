import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3248Test.scala.
ignoreBrowsers("ios,android");
test("B80-ZK-3248", async ({ page }) => {
	await runZTL();
	const groupbox = page.locator("zk=.z-groupbox");
	const caption = page.locator('zk=.z-label:contains("groupbox 1")');
	const centerBody = page.locator("zk=.z-center-body"); // the center's scrolling area
	const padding = (await measure(centerBody, "innerWidth")) - (await measure(centerBody, "width"));
	// Once the center scrolls, the child must fit its content box (clientWidth excludes the scrollbar, of any width)
	const besideScrollbar = async (child: Locator, name: string) => {
		await expect(hasVScrollbar(centerBody), "the center scrolls").toBe(true);
		await expect
			.poll(async () => (await prop(child, "offsetWidth")) - ((await prop(centerBody, "clientWidth")) - padding), {
				message: `the ${name} fits beside the scrollbar (px over)`,
			})
			.toBeLessThanOrEqual(0);
	};

	await caption.click();
	await besideScrollbar(groupbox, "groupbox");

	await caption.click();
	await expect(page.locator("zk=.z-label:contains(some text here)")).toBeHidden(); // the groupbox has closed

	const portalchildren = page.locator("zk=.z-portalchildren");
	await page.locator("zk=.z-panel-icon.z-panel-expand").nth(0).click(); // Panel1's expand button
	await besideScrollbar(portalchildren, "portalchildren");
});
