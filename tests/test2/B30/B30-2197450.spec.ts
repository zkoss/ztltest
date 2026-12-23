import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2197450Test.scala.
test("B30-2197450", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript>
				void dump(Label i) {
					String value = "";
					for (Component r = page.firstRoot; r != null; r = r.nextSibling)
						value += "" + r.id +",";
					i.value = value;
				}
			</zscript>

			<window id="win1" title="win1" border="normal" width="200px">Click
				<button id="btn" label="test" onClick="dump(i1)"/>
				and you shall see "win1,win2,win3,"
				<separator/>
				<label id="i1"/>
				<separator/>
				Then, click <button id="btn1" label="test2" onClick="win2.detach();dump(i2)"/>
				and you shall see "win1,win3,"
				<separator/>
				<label id="i2"/>
			</window>
			<window id="win2" title="win2" width="200px">Hello, 2nd World!</window>
			<window id="win3" title="win3" border="normal" width="200px">Hello, 3rd World!
			</window>
		</zk>`,
	);
	const i1 = page.locator("zk=$i1");
	const windows = page.locator("zk=div.z-window-embedded");
	await page.locator("zk=$btn").click();
	await expect(i1).toHaveText("win1,win2,win3,"); // the click's change has arrived
	await expect(windows).toHaveCount(3);
	await expect(i1).toHaveText("win1,win2,win3,");
	await page.locator("zk=$btn1").click();
	await expect(page.locator("zk=$i2")).toHaveText("win1,win3,");
	await expect(windows).toHaveCount(2);
});
