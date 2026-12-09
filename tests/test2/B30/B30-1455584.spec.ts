import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1455584Test.scala.
test("B30-1455584", async ({ page }) => {
	await runZTL(
		`<vbox>
			Click "hello world", if you see the message change, it is ok.
			<zscript>
				public void doCreate(Event evt) {
					evt.target.setValue("    hello,\\n  world");
				}
				public void doClick(Event evt) {
					evt.target.setValue("    I have\\n  been   clicked");
				}
			</zscript>
			<label id="l1" onCreate="doCreate(event);" onClick="doClick(event)"
				style="font-family: monospace; white-space: pre;" />
			<label id="l2" onCreate="doCreate(event);" onClick="doClick(event)"
				pre="true" />
		</vbox>`,
	);
	const l1 = page.locator("zk=$l1");
	const l2 = page.locator("zk=$l2");
	let strClickBefor = (await l1.textContent())!;
	await l1.click({ position: { x: 2, y: 2 } }); // firefox need
	await expect(l1).not.toHaveText(strClickBefor);
	strClickBefor = (await l2.textContent())!;
	await l2.click({ position: { x: 2, y: 2 } });
	await expect(l2).not.toHaveText(strClickBefor);
});
