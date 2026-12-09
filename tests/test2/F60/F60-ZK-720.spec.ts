import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_720Test.scala.
test("F60-ZK-720", async ({ page }) => {
	await runZTL(
		`<zk xmlns:h="xhtml">
			<h:pre>
					1.Click all the (left/Right) toolbarbutton and see if the toggle effect working.
					  press toolbarbutton and release , 
					  then a tootlebarbutton is persistent checked.
					  
					  (Also need to check if there's any issue with images.')
					  
					2. Click the "test event" , there should show up "Checked:true"
					
					3. Click the "test event" again, there should show up "Checked:false"
					 
				</h:pre>
			<window title="Toolbar window" border="normal" width="400px">
				<label id="lb" value="message: " />
				<toolbar>
					<toolbarbutton id="tbn1" label="Left" mode="toggle" image="/img/network.gif" />
					<space />
					<toolbarbutton id="tbn2" label="Right"  mode="toggle" image="/img/network.gif" dir="reverse" />
					<separator />
					<toolbarbutton id="tbn3" label="checked Left" mode="toggle" checked="true" image="/img/network.gif" />
					<space />
					<toolbarbutton id="tbn4" label="checked Right" mode="toggle" checked="true" image="/img/network.gif" dir="reverse" />

					<separator />
					<toolbarbutton id="tbn5" label="Left" mode="toggle" />
					<space />
					<toolbarbutton id="tbn6" label="Right"  mode="toggle" />
					<separator />
					<toolbarbutton id="tbn7" label="checked Left" mode="toggle" checked="true" />
					<space />
					<toolbarbutton id="tbn8" label="checked Right" mode="toggle" checked="true" dir="reverse" />
				</toolbar>
				<toolbar>
					<toolbarbutton id="tbn9" label="Test event" mode="toggle" onCheck='lbl.setValue("Checked:"+event.isChecked())' />
					<label id="lbl" />
					<space />
				</toolbar>
			</window>
		</zk>`,
	);
	const lbl = page.locator("zk=$lbl");
	const checkAct = async (tbn: Locator) => {
		const toggled = (await prop(tbn, "className")).split(" ").includes("z-toolbarbutton-checked");
		await tbn.click();
		if (toggled) await expect(tbn).not.toContainClass("z-toolbarbutton-checked");
		else await expect(tbn).toContainClass("z-toolbarbutton-checked");
	};
	for (let i = 1; i <= 8; i++) {
		await checkAct(page.locator(`zk=$tbn${i}`));
		await checkAct(page.locator(`zk=$tbn${i}`));
	}
	await page.locator("zk=$tbn9").click();
	await expect(prop(lbl, "innerHTML"), "should be toggled").toContain("true");
	await page.locator("zk=$tbn9").click();
	await expect(prop(lbl, "innerHTML"), "should not be toggled").toContain("false");
});
