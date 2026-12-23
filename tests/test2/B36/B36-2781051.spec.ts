import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2781051Test.scala.
test("B36-2781051", async ({ page }) => {
	await runZTL(
		`<window id="main">
			After clicking
			<button label="test">
				<attribute name="onClick">
					Object oldself = self;
					sub.doModal();
					new Label(""+self.equals(oldself)).setParent(main);
				</attribute>
			</button>, you shall see a modal window.
			Then, close the modal window by clicking closee, and
			you shall see "true" shown below
			<separator/>

			<window id="sub" title="Correct" visible="false" border="normal" width="200px">
				<button label="show title" onClick="l.value = self.parent.title"/>
				<button label="close" onClick="self.parent.setVisible(false)"/>
				<separator/>
				<label id="l"/>
			</window>
		</window>`,
	);
	await page.locator('zk=@button[label="test"]').click();
	await page.locator('zk=@button[label="close"]').click();
	await expect(page.locator("zk=$sub")).toBeHidden(); // the click's change has arrived
	// the label the "test" click adds
	await expect(prop(page.locator("zk=$main").locator("zk=@label").last(), "innerHTML")).toBe("true");
});
