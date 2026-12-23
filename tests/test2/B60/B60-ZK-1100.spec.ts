import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1100Test.scala.
test("B60-ZK-1100", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript>
				String image1 = "/img/Centigrade-Widget-Icons/ArrowDown-16x16.png";
				String image2 = "/img/Centigrade-Widget-Icons/ArrowLeft-16x16.png";
				void changeImage(boolean setMenuImage){
					miImage.setImage(image2);
					miImage2.setImage(image2);
					if (setMenuImage) {
						menuImage.setImage(image2);
						menuImage.setHoverImage("/img/Centigrade-Widget-Icons/ArrowLeftGreen-16x16.png");
					}
				}
			</zscript>
			<div>1. Click 'Image' then 'setImage', the image if 'setImage' should changed from down arrow to left arrow.</div>
			<div>2. Click 'Image' then 'setImage2', the image of 'Image' should changed from down arrow to left arrow.</div>
			<div></div>
			<menubar id="menubar">
				<menuitem id="miImage" image="\${image1}" hoverImage="/img/Centigrade-Widget-Icons/ArrowLeftGreen-16x16.png"/>
				<menu label="Image" id="menuImage">
					<menupopup>
						<menuitem id="miImage2" label="setImage" onClick="changeImage(false)" hoverImage="/img/Centigrade-Widget-Icons/ArrowLeftGreen-16x16.png" image="\${image1}"/>
						<menuitem label="setImage2" onClick="changeImage(true)" hoverImage="/img/Centigrade-Widget-Icons/ArrowLeftGreen-16x16.png" image="\${image1}"/>
					</menupopup>
				</menu>
			</menubar>
		</zk>`,
	);
	const menu = page.locator("zk=.z-menu:contains(Image)");
	await menu.click();
	await page.locator("zk=.z-menuitem:contains(setImage)").first().click(); // "setImage", not "setImage2"

	await expect(
		page.locator("zk=.z-menuitem:eq(0) .z-menuitem-image[src*=Left]"),
		"1. Click 'Image' then 'setImage', the image if 'setImage' should changed from down arrow to left arrow.",
	).toHaveCount(1);

	await menu.click();
	await page.locator("zk=.z-menuitem:contains(setImage2)").click();

	await expect(
		menu.locator("zkn=img"), // its image
		"2. Click 'Image' then 'setImage2', the image of 'Image' should changed from down arrow to left arrow.",
	).toHaveAttribute("src", /Left/);
});
