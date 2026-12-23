import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1969455Test.scala.
test("B30-1969455", async ({ page }) => {
	await runZTL(
		`<window id="w" onA='l1.value += "A"' onB='l1.value += "B"'>
			You shall see "AB" is generated when clicking
			<button label="Test" forward="onA,onB"/>
			<label id="l1"/>
			<separator/>
			<div id="c" onC="l2.value += event.data"/>
			You shall see "XY" is generated when clicking
			<button label="Test" forward="\${c}.onC(XY)"/>
			<label id="l2"/>
			<separator/>
			<div id="d" onD="l3.value += event.data"/>
			You shall see "ZK" is generated when clicking
			<variables data="ZK"/>
			<button label="Test" forward="\${d}.onD(\${data})"/>
			<label id="l3"/>
		</window>`,
	);
	await page.locator("zk=@button:eq(0)").click(); // the button for "AB"
	await expect(page.locator("zk=$l1")).toHaveText("AB");
	await page.locator("zk=@button:eq(1)").click(); // the button for "XY"
	await expect(page.locator("zk=$l2")).toHaveText("XY");
	await page.locator("zk=@button:eq(2)").click(); // the button for "ZK"
	await expect(page.locator("zk=$l3")).toHaveText("ZK");
});
