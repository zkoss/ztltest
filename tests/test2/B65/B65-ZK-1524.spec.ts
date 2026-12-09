import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1524Test.scala.
test("B65-ZK-1524", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
          Issue : use caption in window will cause hflex="min" doesn't work.
	1. Width of "Title" window and "Caption" window should be the same.
	2. Check groupbox and panel also.
        </label>
			<window title="Title" border="normal" hflex="min">
				<div width="200px" height="50px"/>
			</window>
			<window border="normal" hflex="min">
				<caption label="Caption"/>
				<div width="200px" height="50px"/>
			</window>
			<separator/>
			<groupbox title="Title" hflex="min" mold="3d">
				<div width="200px" height="50px"/>
			</groupbox>
			<groupbox hflex="min" mold="3d">
				<caption label="Caption"/>
				<div width="200px" height="50px"/>
			</groupbox>
			<separator/>
			<panel title="Title" border="normal" hflex="min">
				<panelchildren>
					<div width="200px" height="50px"/>
				</panelchildren>
			</panel>
			<panel border="normal" hflex="min">
				<caption label="Caption"/>
				<panelchildren>
					<div width="200px" height="50px"/>
				</panelchildren>
			</panel>
		</zk>`,
	);
	const clsList = ["z-window-embedded", "z-groupbox-3d", "z-panel"];
	for (const cmpClass of clsList) {
		const title = page.locator(`zk=.${cmpClass} :contains(Title)`).first();
		const caption = page.locator(`zk=.${cmpClass} :contains(Caption)`).first();
		await expectEqual(
			measure(title, "width"),
			measure(caption, "width"),
			"Width of 'Title' window and 'Caption' container should be the same.",
		);
	}
});
