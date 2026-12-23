import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1150Test.scala.
test("B65-ZK-1150", async ({ page }) => {
	await runZTL(
		`<zk>
			You should not see any space ("nbsp") after "Help", please use browser "inspector" tool to see its HTML for the result.
			<menubar id="menubar" width="100%">
				<menu label="Project">
					<menupopup>
						<menuitem label="New"/>
						<menuitem label="Open"/>
					</menupopup>
				</menu>
				<menuitem label="Help" style="text-decoration:underline;"/>
				<menu>
					<menupopup>
						<menuitem label="Index"/>
					</menupopup>
				</menu>
			</menubar>
		</zk>`,
	);
	await expect
		.poll(async () => (await page.locator("zk=.z-menuitem-text").allTextContents()).join(""), {
			message: "should not see any space {nbsp} after [Help] ",
		})
		.toBe("Help");
});
