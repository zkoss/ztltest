import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2493245Test.scala.
test("B30-2493245", async ({ page }) => {
	await runZTL(
		`<window id="main">
			You shall see a modal window on top of this
			<zscript><![CDATA[
				zoom = new HtmlMacroComponent();
				zoom.setDynamicProperty("idColumn", 123);
				zoom.setMacroURI("/test2/B30-2493245_macro.zul");
				zoom.setParent(main);
				zoom.afterCompose();
			]]></zscript>
		</window>`,
	);
	await expect
		.poll(
			async () => {
				// Record modal mask z-index
				const winZindex = await prop(page.locator("zk=.z-modal-mask"), "style.zIndex");

				// Record popup z-index
				const popupZindex = await prop(page.locator("zk=.z-window-modal"), "style.zIndex");

				return popupZindex >= winZindex;
			},
			{ message: "The z-index of the main window should be more or equal than the z-index of the mask" },
		)
		.toBe(true);
});
