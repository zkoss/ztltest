import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_381Test.scala.
test("B50-ZK-381", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click right arrow to scroll menubar to right most side.</li>
					<li>Click left arrow to scroll menubar to left most side.</li>
					<li>The bug is fixed if do above without any problem.</li>
				</ol>
			]]></html>
			<menubar id="menubar" width="130px" scrollable="true">
				<menu label="Project" image="/img/Centigrade-Widget-Icons/Briefcase-16x16.png">
					<menupopup>
						<menuitem label="New" onClick="alert(self.label)"  />
						<menuitem label="Open" onClick="alert(self.label)" />
						<menuitem label="Save" onClick="alert(self.label)"  />
						<menuitem label="Exit" onClick="alert(self.label)"  />
					</menupopup>
				</menu>
				<menu label="Help">
					<menupopup>
						<menuitem label="Bug Report" onClick="alert(self.label)"  />
						<menu label="About">
							<menupopup>
								<menuitem label="About Potix"  onClick="alert(self.label)" />
							</menupopup>
						</menu>
					</menupopup>
				</menu>
				<menuitem label="ZK Web Framework" onClick="alert(self.label)" />
			</menubar>
		</zk>`,
	);
	const menubar = page.locator("zk=$menubar");
	const body = menubar.locator("zkn=body"); // its scrolling area
	let e = menubar.locator("zkn=cave").locator(":scope > *").first(); // the first of its menus
	// 0
	const wd1 = await prop(e, "offsetWidth");
	e = e.locator("xpath=following-sibling::*[1]");
	// 1
	const wd2 = await prop(e, "offsetWidth");
	e = e.locator("xpath=following-sibling::*[1]");
	// 2
	const wd3 = await prop(e, "offsetWidth");
	// The arrows ignore a click while the menubar scrolls, on a timer that leaves no mark when it ends.
	const scrollStopped = async () => {
		let last: number | undefined;
		await expect
			.poll(
				async () => {
					const now = await measure(body, "scrollLeft");
					const stopped = now === last;
					last = now;
					return stopped;
				},
				{ intervals: [100] },
			)
			.toBe(true);
	};
	for (let j = 0; j < 5; j++) {
		await page.locator("zk=.z-menubar").locator("zkn=right").click(); // its right scroll arrow
		await scrollStopped(); // the scroll has finished
	}
	const end = wd1 + wd2 + wd3 - (await measure(body, "outerWidth"));
	await expectEqualWithin(prop(body, "scrollLeft"), end, 16);
	for (let j = 0; j < 5; j++) {
		await page.locator("zk=.z-menubar").locator("zkn=left").click(); // its left scroll arrow
		await scrollStopped(); // the scroll has finished
	}
	await expect(prop(body, "scrollLeft")).toBe(0);
});
