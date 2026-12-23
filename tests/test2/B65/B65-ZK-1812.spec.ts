import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1812Test.scala.
test("B65-ZK-1812", async ({ page }) => {
	await runZTL(
		`<zk xmlns:w="client">

			<vlayout>
				currently only buttons 1-5 should work as expected (and return the expected data). before the fix 4 and 5 ignore all or parts of event data
				<div>
					1.
					<button label="fire event" w:onClick="zAu.send(new zk.Event(this.$f('message1'), 'onFoo', 'plain string', {toServer:true}));"/>
					zAu.send(new zk.Event(this.$f('message1'), 'onFoo', 'plain string', {toServer:true}));
				</div>
				Expected Result: plain string
				<hlayout>
					Actual Result: <label id="message1" onFoo="self.setValue(event.getData().toString())"/>
				</hlayout>

				<div>
					2.
					<button label="fire event" w:onClick="zAu.send(new zk.Event(this.$f('message2'), 'onFoo', {'' : 'attrValueWithEmptyName'}, {toServer:true}));"/>
					zAu.send(new zk.Event(this.$f('message2'), 'onFoo', {'' : 'attrValueWithEmptyName'}, {toServer:true}));
				</div>
				Expected Result: attrValueWithEmptyName -------------> {'' : 'attrValueWithEmptyName'} is interpreted as plain string
				<hlayout>
					Actual Result: <label id="message2" onFoo="self.setValue(event.getData().toString())"/>
				</hlayout>

				<div>
					3.
					<button label="fire event" w:onClick="zAu.send(new zk.Event(this.$f('message3'), 'onFoo', {'' : {'attrName' : 'attrValue'}}, {toServer:true}));"/>
					zAu.send(new zk.Event(this.$f('message3'), 'onFoo', {'' : {'attrName' : 'attrValue'}}, {toServer:true}));
				</div>
				Expected Result: {"attrName" : "attrValue"} -------------> {'' : {'attrName' : 'attrValue'}} is interpreted as {'attrName' : 'attrValue'}
				<hlayout>
					Actual Result: <label id="message3" onFoo="self.setValue(event.getData().toString())"/>
				</hlayout>

				<div>
					4.
					<button label="fire event" w:onClick="zAu.send(new zk.Event(this.$f('message4'), 'onFoo', {'attrName' : 'attrValue'}, {toServer:true}));"/>
					zAu.send(new zk.Event(this.$f('message4'), 'onFoo', {'attrName' : 'attrValue'}, {toServer:true}))
				</div>
				Expected Result: {"attrName" : "attrValue"} -------------> should remain unchanged (no ERROR thrown)
				<hlayout>
					Actual Result: <label id="message4" onFoo="self.setValue(event.getData().toString())"/>
				</hlayout>

				<div>
					5.
					<button label="fire event" w:onClick="zAu.send(new zk.Event(this.$f('message5'), 'onFoo', {'' : 'attrValueWithEmptyName', 'attrName' : 'attrValue'}, {toServer:true}));"/>
					zAu.send(new zk.Event(this.$f('message5'), 'onFoo', {'' : 'attrValueWithEmptyName', 'attrName' : 'attrValue'}, {toServer:true}));
				</div>
				Expected Result: {"" : "attrValueWithEmptyName", "attrName" : "attrValue"} -------------> should remain unchanged
				<hlayout>
					Actual Result: <label id="message5" onFoo="self.setValue(event.getData().toString())"/>
				</hlayout>

			</vlayout>
		</zk>`,
	);
	const expected = [
		"plain string",
		"attrValueWithEmptyName",
		'{"attrName":"attrValue"}',
		'{"attrName":"attrValue"}',
		'{"":"attrValueWithEmptyName","attrName":"attrValue"}',
	];
	for (let i = 0; i < expected.length; i++) {
		await page.locator("zk=.z-button:contains(fire event):eq(" + i + ")").click();
		const lbl = page
			.locator("zk=.z-label:contains(Actual Result)")
			.nth(i)
			.locator("xpath=..")
			.locator("xpath=following-sibling::*[1]")
			.locator("zk=.z-label");
		await expect(lbl).toContainText(expected[i]);
	}
});
