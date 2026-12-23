import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1899749Test.scala.
test("B30-1899749", async ({ page }) => {
	await runZTL(
		`<window title="Test of Progressmetter">
			<html><![CDATA[
				<p>At beginning, it shall be 30%.</p>
				Case 1:
				<ol>
					<li>Click "width 200" and it shall scale correctly.</li>
					<li>Click "hide", then "set 80", then, "show" and it shall be 80%.</li>
					<li>Click "hide", then "width 100", then, "show" and it shall be 80% and 100px width.</li>
				</ol>
				Case 2: With IE6,
				<ol>
					<li>Click "set 80", "width 200" and "width 100"</li>
				</li>
			]]></html>

			<div id="sp">
				<progressmeter width="100px" id="pm" value="30"/>
			</div>
			<button label="set 0" onClick="pm.setValue(0)"/>
			<button label="set 10" onClick="pm.setValue(10)"/>
			<button label="set 80" onClick="pm.setValue(80)"/>
			<button label="set 100" onClick="pm.setValue(100)"/>
			<button label="width 200">
				<attribute name="onClick">pm.setWidth("200px")</attribute>
			</button>
			<button label="width 100">
				<attribute name="onClick">pm.setWidth("100px")</attribute>
			</button>
			<button label="hide" onClick="sp.setVisible(false)"/>
			<button label="show" onClick="sp.setVisible(true)"/>
		</window>`,
	);
	const progress = page.locator("zk=@progressmeter");
	const img = progress.locator("zkn=img"); // its bar
	// the bar's width in percent of the meter's
	const percent = async () => Math.trunc(((await measure(img, "width")) * 100) / (await measure(progress, "width")));
	await expectEqualWithin(30, await percent(), 2);
	await expectEqualWithin(30, measure(img, "width"), 2);
	await expect(measure(progress, "outerWidth")).toBe(100);
	await page.locator("zk=@button:eq(4)").click(); // width 200
	await expect(measure(progress, "outerWidth")).toBe(200); // the click's change has arrived
	await expectEqualWithin(30, await percent(), 2);
	await expectEqualWithin(60, measure(img, "width"), 2);
	await expect(measure(progress, "outerWidth")).toBe(200);
	await page.locator("zk=@button:eq(2)").click(); // set 80
	await expectEqualWithin(160, measure(img, "width"), 2);
	await expect(measure(progress, "outerWidth")).toBe(200);
	await page.locator("zk=@button:eq(6)").click(); // hide
	await expect(page.locator("zk=$sp")).toBeHidden(); // the click's change has arrived
	await page.locator("zk=@button:eq(5)").click(); // width 100
	await page.locator("zk=@button:eq(7)").click(); // show
	await expect(progress).toBeVisible(); // the click's change has arrived
	await expectEqualWithin(80, await percent(), 2);
	await expectEqualWithin(80, measure(img, "width"), 2);
	await expect(measure(progress, "outerWidth")).toBe(100);
});
