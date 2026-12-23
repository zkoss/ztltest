import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1847Test.scala.
test("B65-ZK-1847", async ({ page }) => {
	await runZTL(
		`<zk xmlns:w="client">
			<vlayout>
				click the buttons, it should work as expected (and return the expected data).
				<div>
					1.
					<button label="fire event" w:onClick="zAu.send(new zk.Event(this.$f('message1'), 'onFoo', null, {toServer:true}));"/>
					zAu.send(new zk.Event(this.$f('message1'), 'onFoo', null, {toServer:true}));
				</div>
				Expected Result: null
				<hlayout>
					Actual Result: <label id="message1" onFoo='self.value = "" + event.data' />
				</hlayout>
			</vlayout>
		</zk>`,
	);
	await page.locator("zk=.z-button").click();
	await expect(page.locator("zk=.z-hlayout .z-label"), "it should work as expected").toContainText(["null"]);
});
