import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35-2086068Test.scala.
test("B35-2086068", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>
		<!--
			B35-2086068.zul
			Mon Sep  1 13:04:38 TST 2008, Created by jumperchen
		-->
		<window>
			1. Click "Change minimized" button twice.
			<separator/>
			2. Click "Add top toolbar" button.
			<separator/>
			3. Panel shouldn't disappear.(That is correct)
			<panel id="p1" title="Panel Component" border="normal" width="500px"
				maximizable="true" minimizable="true">
				<panelchildren>
					<grid>
						<columns>
							<column label="Name" />
							<column label="Description" />
						</columns>
						<rows>
							<row>
								<label value="Ivan" />
								<label value="MIS" />
							</row>
							<row>
								<label value="ohpizz" />
								<label value="Testing" />
							</row>
						</rows>
					</grid>
				</panelchildren>
			</panel>
			<button id="change" label="Change minimized">
				<attribute name="onClick">
					p1.minimized=!p1.minimized;
				</attribute>
			</button>
			<separator />
			<button id="add" label="Add top toolbar">
				<attribute name="onClick">
					if(topbar.visible==false) {
						p1.addToolbar("tbar", topbar);
						topbar.visible=true;
					} else
						alert("Only one top toolbar is allowed");
				</attribute>
			</button>
			<toolbar id="topbar" visible="false">
				<toolbarbutton label="top1" />
				<toolbarbutton label="top2" />
			</toolbar>
			<toolbar id="bottombar" visible="false">
				<toolbarbutton label="bottom1" />
				<toolbarbutton label="bottom2" />
			</toolbar>
			<toolbar id="footbar" visible="false">
				<toolbarbutton label="foot1" />
				<toolbarbutton label="foot2" />
			</toolbar>
		</window>`,
	);
	const change = page.locator("zk=$change");
	const p1 = page.locator("zk=$p1");
	// click change button twice
	await change.click();
	await expect(p1).toBeHidden();
	await change.click();
	await expect(p1).toBeVisible();
	// click add button
	await page.locator("zk=$add").click();
	await expect(page.locator("zk=$topbar")).toBeVisible(); // the click's change has arrived
	await expect(p1).toBeVisible();
});
