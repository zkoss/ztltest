import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2943533Test.scala.
test("B50-2943533", async ({ page }) => {
	await runZTL(
		`<window title="" border="normal" width="400">
			<grid>
				<columns id="cols" sizable="true" menupopup="auto" >
					<column label="A" />
					<column label="B" />
					<column label="C" />
					<column label="D" />
				</columns>
				<rows>
					<row>
						<cell>
							<label value="a" />
						</cell>
						<cell>
							<label value="b" />
						</cell>
						<cell>
							<label value="c" />
						</cell>
						<cell>
							<label value="d" />
						</cell>
					</row>
				</rows>
			</grid>
			<button id="btn" label="Click me should alert a message."></button>
			<zscript><![CDATA[
				import org.zkoss.zk.ui.event.EventListener;
				import org.zkoss.zk.ui.event.Events;

				btn.addEventListener(Events.ON_CLICK, new EventListener() {
					public void onEvent(Event arg0) throws Exception {
						Messagebox.show("If you can see the message, the bug is fixed.");
					}
				});
			]]></zscript>
		</window>`,
	);
	const highlighted = page.locator("zk=.z-window-highlighted");
	await expect(highlighted).toHaveCount(0);
	await page.locator("zk=$btn").click();
	await expect(highlighted).toHaveCount(1);
});
