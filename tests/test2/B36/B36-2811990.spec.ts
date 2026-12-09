import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2811990Test.scala.
test("B36-2811990", async ({ page }) => {
	await runZTL(
		`<window title="My First Window" border="normal" width="600px">
			<html><![CDATA[
				<ol>
					<li>Move mouse to the Slider's nob, the tooltiptext shall be "50"; if it
						does not show, it is a bug</li>
					<li>Drag the nob of the slider to "70"; move mouse to slider's nob, the
						tooltiptext shall be "70"; if it does not showw, it is a bug</li>
					<li>Press button to change curpos to 10</li>
					<li>Move mouse to the Slider's nobe, the tooltiptext shall be "10"; if it
						is NOT "10", it is a bug.</li>
				</ol>
			]]>
			</html>
			<slider id="sl" curpos="50"/>
			<button label="change slider's curpos to 10" onClick="sl.curpos=10"/>
		</window>`,
	);
	const sl = page.locator("zk=$sl");
	const btn = sl.locator("zkn=btn"); // its knob
	await expect(btn).toHaveAttribute("title", "50");
	await dragdropTo(btn, { x: 8, y: 6 }, { x: 45, y: 8 });
	await waitResponse(); // for ios's slow response time (waitResponse is not enough)
	await expect(attr(sl, "curpos"), "the drag should move the slider").not.toBe(50);
	const movedTo = await attr(sl, "curpos");
	await expect(btn, "the tooltip should show the slider's new position").toHaveAttribute("title", String(movedTo));
	if ((await themeName()) === "iceblue") {
		expect(movedTo, "under IceBlue the drag should land on 70").toBe(70);
	}
	await page.locator("zk=@button").click();
	await expect(btn).toHaveAttribute("title", "10");
});
