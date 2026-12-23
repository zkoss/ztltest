import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2922847Test.scala.
test("B50-2922847", async ({ page }) => {
	await runZTL(
		`<zk>
			Please cleck the toolbarbutton label to see the font should be bold
			<toolbarbutton id="tbtn" label="click me" style="font-weight:bold"
				onClick='self.style = self.style.equals("font-weight:bold;") ? "font-weight:bold;":"font-weight:normal;"'/>
		</zk>`,
	);
	const content = page.locator("zk=.z-toolbarbutton-content");
	await expect(content).toHaveCSS("font-weight", "700");
	await page.locator("zk=$tbtn").click();
	await expect(content).toHaveCSS("font-weight", "400");
});
