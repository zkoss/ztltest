import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2128058Test.scala.
test("B30-2128058", async ({ page }) => {
	await runZTL(
		`<borderlayout height="500px">
			<north  id="west" visible="false" maxsize="300" size="50%" splittable="true" collapsible="true">
			</north>
			<center border="0">

				<button label="Click me, then you should see the North region." onClick='west.visible = !west.visible'/>
			</center>
		</borderlayout>`,
	);
	// the North region's outer box: 0 px high, so it counts as visible while displayed
	const west = page.locator("zk=$west");
	await expect(west, "west.isVisible() is true!").toHaveCSS("display", "none");
	await page.locator("zk=@button").click();
	await expect(west, "west.isVisible() is not found.").not.toHaveCSS("display", "none");
});
