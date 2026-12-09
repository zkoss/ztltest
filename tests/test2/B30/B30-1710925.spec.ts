import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1710925Test.scala.
test("B30-1710925", async ({ page }) => {
	await runZTL(
		`<window id="w" title="Test of the style component">
			Bug 1710925: you shall see the background color changed when
			pressing the buttons in order.
			<separator/>
			The 3rd botton work slow in IE6, IE7 and doesn't work in SA, it won't fixed.
			<separator/>
			<button id="btn1" label="1. change background to yellow">
				<attribute name="onClick">{
					Style s = new Style();
					s.setContent("body {background: yellow}");
					s.setId("style");
					s.setParent(w);
				}</attribute>
			</button>
			<button id="btn2" label="2. change background to blue">
				<attribute name="onClick">
					style.setContent("body {background: blue}");
				</attribute>
			</button>
			<button id="btn3" label="3. remove the background">
				<attribute name="onClick">
					style.detach();
				</attribute>
			</button>
		</window>`,
	);
	const body = page.locator("body");
	await page.locator("zk=$btn1").click();
	await expect(body).toHaveCSS("background-color", "rgb(255, 255, 0)");
	await page.locator("zk=$btn2").click();
	await expect(body).toHaveCSS("background-color", "rgb(0, 0, 255)");
});
