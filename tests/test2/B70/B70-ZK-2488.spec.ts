import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2488Test.scala.
test("B70-ZK-2488", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
		1. you should see the circle icon display at label's left
	</label>
			<groupbox closable="true" title="Groupbox">
				<caption iconSclass="z-icon-circle">
					<label value="Test-Label" />
				</caption>
				caption in groupbox
			</groupbox>
			<separator />
			<tabbox>
				<tabs>
					<tab>
						<caption iconSclass="z-icon-circle">
							<label value="Test-Label" />
						</caption>
					</tab>
				</tabs>
				<tabpanels>
					<tabpanel>caption in tabbox/tab</tabpanel>
				</tabpanels>
			</tabbox>
			<separator />
			<panel closable="true" minimizable="true"  title="Panel">
				<caption iconSclass="z-icon-circle">
					<label value="Test-Label" />
				</caption>
				<panelchildren>caption in panel</panelchildren>
			</panel>
			<separator />
			<window closable="true" minimizable="true"  title="Window">
				<caption iconSclass="z-icon-circle">
					<label value="Test-Label" />
				</caption>
				caption in window
			</window>
		</zk>`,
	);
	const c = page.locator("zk=.z-caption-content");
	const l = page.locator("zk=.z-caption-content>.z-label");
	for (let index = 0; index < 4; index++) { // c.length, l.length
		const caption = c.nth(index);
		const label = l.nth(index);
		await expect
			.poll(async () => (await measure(caption, "positionLeft")) < (await measure(label, "positionLeft")))
			.toBe(true);
	}
});
