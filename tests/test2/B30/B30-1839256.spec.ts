import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1839256Test.scala.
test("B30-1839256", async ({ page }) => {
	await runZTL(
		`<zk>
			<window title="Test of long operation">
				Clicks the Test button and you shall see alert after 10 seconds (Bug 1839256).
				To verify bug 1907640, test this file with Glassfish.
				<separator/>
				Moreover, all following clicks are ignored before alert is shown (Feature 1859533).
				<separator/>
				<button label="Test" autodisable="self">
					<attribute name="onClick">
						org.zkoss.lang.Threads.sleep(10000);
						alert("Everything goes fine");
					</attribute>
				</button>
			</window>
		</zk>`,
	);
	const highlighted = page.locator("zk=.z-window-highlighted");
	const modal = page.locator("zk=.z-window-modal");
	await page.locator("zk=.z-button").click();
	await expect(highlighted.or(modal)).toHaveCount(1, { timeout: 15_000 });
});
