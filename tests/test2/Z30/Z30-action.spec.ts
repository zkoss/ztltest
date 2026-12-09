import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z30/Z30_actionTest.scala.
test("Z30-action", async ({ page }) => {
	await runZTL(
		`<window title="Test of JavaScript Utilities">
			<script><![CDATA[
				var comm = {
					getData: function (args, start) {
						var len = args.length, data;
						if (len > start) {
							data = [];
							for (var j = start; j < len; ++j)
								data[j - start] = args[j];
						}
						return data;
					},
					sendUser: function (element) {
						zAu.send(new zk.Event(zk.Widget.$(element), 'onUser', comm.getData(arguments, 1)));
					},
					sendEvent: function (element, evtnm) {
						zAu.send(new zk.Event(zk.Widget.$(element), evtnm, comm.getData(arguments, 2)));
					}
				};

			]]></script>
			<vbox>
				You can click each link, then you should see that the label is the same as that link.
				<html onUser='l.value ="onUser "+org.zkoss.lang.Objects.toString(event.data)'><![CDATA[
					<a id="a1" href="javascript:;" onclick="comm.sendUser(this);">onUser with null</a>
					<a id="a2"  href="javascript:;" onclick="comm.sendUser(this, 'One');">onUser with One</a>
					<a id="a3" href="javascript:;" onclick="comm.sendUser(this, 'One', 'Two');">onUser with [One, Two]</a>
					<a id="a4" href="javascript:;" onclick="comm.sendEvent(this, 'onUser', '1', '2');">onUser with [1, 2]</a>
				]]></html>
				<separator/>
				<label id="l"/>
			</vbox>
		</window>`,
	);
	const l = page.locator("zk=$l");
	await page.locator("#a1").click();
	await expect(l).toHaveText("onUser null");

	await page.locator("#a2").click();
	await expect(l).toHaveText("onUser [One]");

	await page.locator("#a3").click();
	await expect(l).toHaveText("onUser [One, Two]");

	await page.locator("#a4").click();
	await expect(l).toHaveText("onUser [1, 2]");
});
