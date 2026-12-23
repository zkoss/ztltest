import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1884Test.scala.
test("B65-ZK-1884", async ({ page }) => {
	await runZTL(
		`<?page contentType="text/html;charset=UTF-8"?>
		<zk xmlns:w="http://www.zkoss.org/2005/zk/client">
			<window border="normal" width="500px" height="200px">
				<vbox>
					click slider's rightmost position, its value should not be greater then 70
					<separator spacing="4px" />
					<hbox>
						<label id="lb" value="40" />/ 70
					</hbox>
					<separator spacing="4px" />
					<slider orient="horizontal" maxpos="70" curpos="40">
						<attribute w:name="onScroll"><![CDATA[
							var pos = this.getCurpos();
							this.$f("lb").setValue(pos);
						]]></attribute>
					</slider>
				</vbox>
			</window>
		</zk>`,
	);
	const btn = page.locator("zk=.z-slider-horizontal").locator("zkn=btn"); // its knob
	const label = page.locator("zk=.z-hbox .z-label:eq(0)"); // the value, 40 at first
	await dragAndDrop(btn, { x: 218, y: 0 });
	await expect(label).not.toHaveText("40"); // the drag's change has arrived

	await expect
		.poll(async () => parseInt((await label.textContent())!), {
			message: "its value should not be greater then 70",
		})
		.toBeLessThanOrEqual(70);
});
