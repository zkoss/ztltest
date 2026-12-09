import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2090731Test.scala.
test("B30-2090731", async ({ page }) => {
	await runZTL(
		`<zk>
			Click the change button, and the image of the button shall change.
			Then, click the reset button, and the image shall change back.
			<separator/>
			<button id="b" label="Left" image="/test2/img/m1.gif" width="125px"/>
			<separator/>
			<zscript>
				import org.zkoss.image.*;
			</zscript>
			<button label="change"
				onClick='b.setImageContent(new AImage("t", desktop.webApp.getResourceAsStream("/test2/img/folder.gif")))'/>
			<button label="reset"
				onClick='b.setImage("/test2/img/m1.gif"); '/>
		</zk>`,
	);
	const image = page.locator("zk=@button:eq(0) img"); // the "Left" button's image
	const ori = await image.getAttribute("src");
	await page.locator('zk=@button[label="change"]').click();
	await expect(image).not.toHaveAttribute("src", ori!);
	await page.locator('zk=@button[label="reset"]').click();
	await expect(image).toHaveAttribute("src", ori!);
});
