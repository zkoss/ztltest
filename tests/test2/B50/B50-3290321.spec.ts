import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3290321Test.scala.
test("B50-3290321", async ({ page }) => {
	await runZTL(
		`<window title="Listbox" border="normal">
			Please scroll to the right most, and click upon the header of the grid to trigger a sorting function, and then the label inside the header should not be appeared in the current screen.
			<separator bar="true" />
			<listbox id="lb">
				<listhead sizable="true">
					<listheader align="center" width="40px"
						image="/img/Centigrade-Widget-Icons/ArrowsUpDown-16x16.png" />
					<listheader align="center" width="40px"
						image="/img/Centigrade-Widget-Icons/Envelope-16x16.png" />
					<listheader align="center" width="40px"
						image="/img/Centigrade-Widget-Icons/PaperClip-16x16.png" />
					<listheader id="sh" label="Subject" width="4000px" sort="auto" />
					<listheader label="Received" sort="auto" />
				</listhead>
				<listitem height="28px">
					<listcell
						image="/img/Centigrade-Widget-Icons/ArrowUpOrange-16x16.png" />
					<listcell
						image="/img/Centigrade-Widget-Icons/EnvelopeOpen-16x16.png" />
					<listcell
						image="/img/Centigrade-Widget-Icons/PaperClip-16x16.png" />
					<listcell label="ZK Jet 0.8.0 is released" />
					<listcell label="2008/11/17 17:41:29" />
				</listitem>
				<listitem height="28px">
					<listcell
						image="/img/Centigrade-Widget-Icons/ArrowDown-16x16.png" />
					<listcell
						image="/img/Centigrade-Widget-Icons/Envelope-16x16.png" />
					<listcell
						image="/img/Centigrade-Widget-Icons/PaperClip-16x16.png" />
					<listcell label="URLs for iPhone-Optimized Google Sites" />
					<listcell label="2008/11/17 15:56:37" />
				</listitem>
				<listitem height="28px">
					<listcell label="&#160;" />
					<listcell
						image="/img/Centigrade-Widget-Icons/EnvelopeOpen-16x16.png" />
					<listcell label="&#160;" />
					<listcell label="Style Guide for ZK 3.5 released" />
					<listcell label="2008/11/14 13:23:07" />
				</listitem>
				<listitem height="28px">
					<listcell
						image="/img/Centigrade-Widget-Icons/ArrowUpOrange-16x16.png" />
					<listcell
						image="/img/Centigrade-Widget-Icons/EnvelopeOpen-16x16.png" />
					<listcell label="&#160;" />
					<listcell label="ZK Studio 0.9.0 released." />
					<listcell label="2008/11/16 10:26:37" />
				</listitem>
			</listbox>
		</window>`,
	);
	const lb = page.locator("zk=$lb");
	const body = lb.locator("zkn=body"); // its scrolling area
	await body.hover();
	await page.mouse.wheel(3000, 0);
	await waitResponse(); // ZK reports the scroll position 300 ms after a scroll; a redraw before then undoes it
	await lb.click({ position: { x: (await measure(lb, "outerWidth")) - 5, y: 2 } });
	await waitResponse(); // the check below must see the reply
	await expect(measure(body, "scrollLeft")).not.toBe(0);
});
