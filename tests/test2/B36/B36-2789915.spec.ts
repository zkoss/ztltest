import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2789915Test.scala.
test("B36-2789915", async ({ page }) => {
	await runZTL(
		`<zk>
			Please press upon the MSN icon to reset the hoverIamge, and then move the mouse out the button, you should see a defender image.
			<toolbar width="200px" id="tb" sclass="vista" height="20px"
				align="end">
				<toolbarbutton id="toolbarbutton1" image="/img/live.gif"
					disabled="false" hoverImage="/img/network.gif"

					onClick='toolbarbutton1.setDisabled(!toolbarbutton1.isDisabled());
					if (toolbarbutton1.isDisabled()) {

					toolbarbutton1.setImage("/img/defender.gif");

					toolbarbutton1.setHoverImage(null);
					} else {

					toolbarbutton1.setImage("/img/live.gif");
					}' />
			</toolbar>
			<label id="l1"> out </label>
		</zk>`,
	);
	const toolbarbutton1 = page.locator("zk=$toolbarbutton1");
	const img = toolbarbutton1.locator("zk=img");
	await toolbarbutton1.hover();
	await toolbarbutton1.click();
	await expect(img).toHaveAttribute("src", /defender/); // the click's change has arrived
	await page.locator("zk=$l1").hover();
	await expect(img).toHaveAttribute("src", /defender/);
});
