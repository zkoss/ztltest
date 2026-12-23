import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2959024Test.scala.
test("B50-2959024", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript>
				import org.zkoss.zk.ui.util.*;
			</zscript>
			<div height="100px" width="300px" id="div">
				<attribute name="onLater">
					Thread.sleep(3000);
					Clients.clearBusy();
					alert(event.data);
				</attribute>
			</div>
			<button label="Click Me">
				<attribute name="onClick">
					Clients.showBusy("You should see an alert about the result after 2 seconds.");
					Events.echoEvent("onLater", div, "If you can see the message, the bug is fixed!");
				</attribute>
			</button>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=@window")).toHaveCount(1, { timeout: 5_000 + 2_000 });
});
