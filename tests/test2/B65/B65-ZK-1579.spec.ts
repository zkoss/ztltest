import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1579Test.scala.
test("B65-ZK-1579", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
          1. Click "toggle" button.
		2. See "Listbox B" showed.
		3. Click "toggle" button again.
		4. Should see "Listbox A" resized to match hflex="1".
        </label>
			<window title="Window1" border="normal" id="win" width="500px">
				<hlayout hflex="1" vflex="min">
					<vlayout hflex="1" vflex="min">
						<label value="Listbox A"/>
						<listbox hflex="1">
							<listitem label="A1"/>
							<listitem label="A2"/>
						</listbox>
					</vlayout>
					<vlayout hflex="1" vflex="min" id="d" visible="false">
						<label value="Listbox B"/>
						<listbox hflex="1">
							<listitem label="B1"/>
							<listitem label="B2"/>
						</listbox>
					</vlayout>
				</hlayout>
				<button label="toggle" onClick="d.visible = !d.visible;"/>
			</window>
		</zk>`,
	);
	const win = page.locator("zk=.z-window-embedded");
	const hlayout = win.locator("zk=.z-hlayout-inner").first(); // the hlayout's slot of "Listbox A"
	const wd0 = await measure(hlayout, "width");
	const toggle = page.locator("zk=.z-button:contains(toggle)");
	const labelB = win.locator("zk=.z-label:contains(Listbox B)");
	await toggle.click();
	await expect(labelB).toBeVisible(); // the click's change has arrived
	await expect(labelB, "See 'Listbox B' showed.").toHaveCount(1);
	await expect(win.locator("zk=.z-listbox").first(), "See 'Listbox B' showed.").toBeAttached();

	await toggle.click();
	await expect(measure(hlayout, "width"), "Should see 'Listbox A' resized to match hflex='1'.").toBe(wd0);
});
