import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2968752Test.scala.
test("B50-2968752", async ({ page }) => {
	await runZTL(
		`<zk>
			<menubar id="menubar" width="200px">
				<menu id="menu" label="click me"
					image="/img/Centigrade-Widget-Icons/QuestionmarkButton-16x16.png">
					<menupopup>
						<menuitem id="menuitem"  label="Change"
							onClick='menu.setImage("/img/Centigrade-Widget-Icons/Briefcase-16x16.png")' />
					</menupopup>
				</menu>
			</menubar>
		</zk>`,
	);
	const menu = page.locator("zk=$menu");
	await expect(attr(menu, "image")).toBe("/zktest/img/Centigrade-Widget-Icons/QuestionmarkButton-16x16.png");
	await menu.click();
	await page.locator("zk=$menuitem").click();
	await expect(attr(menu, "image")).toBe("/zktest/img/Centigrade-Widget-Icons/Briefcase-16x16.png");
});
