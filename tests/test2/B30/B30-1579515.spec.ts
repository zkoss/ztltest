import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1579515Test.scala.
test("B30-1579515", async ({ page }) => {
	await runZTL(
		`<window id="win" context="menu" border="normal" contentStyle="background-color:blue">
			<menupopup id="menu">
				<menu label="Save"/>
			</menupopup>
		</window>`,
	);
	await page.locator("zk=$win").click({ button: "right" });
	await expect(page.locator("zk=$menu")).toBeVisible();
});
