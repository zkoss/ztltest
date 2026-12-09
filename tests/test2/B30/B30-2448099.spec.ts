import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2448099Test.scala.
test("B30-2448099", async ({ page }) => {
	await runZTL(
		`<window id="win" title="My First Window" border="normal" width="400px">
			<html>
				<![CDATA[
				<ol>
					<li>FireFox only</li>
					<li>Press "add onXyz&#36;Abc event listener" button.</li>
					<li>You shall see nothing happened. Otherwise, it is a bug.</li>
					<li>Done</li>
				</ol>
				]]>
			</html>
			<button label="add onXyz$Abc event listener">
				<attribute name="onClick"><![CDATA[
					win.addEventListener("onXyz$Abc", new EventListener() {
						public void onEvent(Event evt) {
							//do nothing
						}
					});
				]]></attribute>
			</button>
		</window>`,
	);
	await page.locator("zk=@button").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
