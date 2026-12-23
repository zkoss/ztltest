import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_537Test.scala.
test("F60-ZK-537", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>The buttons should aligned correctly.</div>
			<checkbox id="cbOne" label="hlayout one" checked="true" />
			<checkbox id="cbTwo" label="hlayout two" checked="true" />
			<checkbox id="cbThree" label="hlayout three" checked="true" />
			<radiogroup>
				<attribute name="onCheck">
					String s = self.getSelectedItem().getLabel();

					if (cbOne.isChecked()) {
						hlOne.setValign(s);
						lbOne.setLabel("align "+s);
					}
					if (cbTwo.isChecked()) {
						hlTwo.setValign(s);
						lbTwo.setLabel("align "+s);
					}
					if (cbThree.isChecked()) {
						hlThree.setValign(s);
						lbThree.setLabel("align "+s);
					}
				</attribute>
				<radio label="top" id="rTop" />
				<radio label="middle" id="rMiddle" />
				<radio label="bottom" id="rBottom" />
			</radiogroup>
			<hlayout id="hlOne" height="100px">
				<button id="lbOne" label="align top" />
				<window id="win1" width="100px" height="100px" title="test window" border="normal" />
			</hlayout>
			<hlayout id="hlTwo" valign="middle" height="100px">
				<button id="lbTwo" label="align middle" />
				<window id="win2" width="100px" height="100px" title="test window" border="normal" />
			</hlayout>
			<hlayout id="hlThree" valign="bottom" height="100px">
				<button id="lbThree" label="align bottom" />
				<window id="win3" width="100px" height="100px" title="test window" border="normal" />
			</hlayout>
		</zk>`,
	);
	const lbOne = page.locator("zk=$lbOne");
	const lbTwo = page.locator("zk=$lbTwo");
	const lbThree = page.locator("zk=$lbThree");
	const win1 = page.locator("zk=$win1");
	const win2 = page.locator("zk=$win2");
	const win3 = page.locator("zk=$win3");
	const clickAndCheck = async (wgt: Locator, align: string) => {
		await wgt.locator("zkn=real").click();
		await expect(lbThree).toHaveText(`align ${align}`); // the click's change has arrived
		await checkAlign(lbOne, win1, align);
		await checkAlign(lbTwo, win2, align);
		await checkAlign(lbThree, win3, align);
	};
	const checkAlign = async (w1: Locator, w2: Locator, align: string) => {
		if (align === "top") {
			await expect
				.poll(async () => (await measure(w1, "offsetTop")) - (await measure(w2, "offsetTop")) < 2, {
					message: "Should align top",
				})
				.toBe(true);
		} else if (align === "middle") {
			await expect
				.poll(
					async () => {
						const middle1 = (await measure(w1, "offsetTop")) + (await measure(w1, "outerHeight")) / 2;
						const middle2 = (await measure(w2, "offsetTop")) + (await measure(w2, "outerHeight")) / 2;
						return middle1 - middle2 < 2;
					},
					{ message: "Should align middle" },
				)
				.toBe(true);
		} else if (align === "bottom") {
			await expect
				.poll(
					async () => {
						const bottom1 = (await measure(w1, "offsetTop")) + (await measure(w1, "outerHeight"));
						const bottom2 = (await measure(w2, "offsetTop")) + (await measure(w2, "outerHeight"));
						return bottom1 - bottom2 < 2;
					},
					{ message: "Should align bottom" },
				)
				.toBe(true);
		}
	};
	await checkAlign(lbOne, win1, "top");
	await checkAlign(lbTwo, win2, "middle");
	await checkAlign(lbThree, win3, "bottom");
	await clickAndCheck(page.locator("zk=$rTop"), "top");
	await clickAndCheck(page.locator("zk=$rMiddle"), "middle");
	await clickAndCheck(page.locator("zk=$rBottom"), "bottom");
});
