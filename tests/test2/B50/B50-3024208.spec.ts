import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3024208Test.scala.
test("B50-3024208", async ({ page }) => {
	await runZTL(
		`<zk>
			<html>
				<![CDATA[
					<ol>
						<li>Check that the icon of datebox button does not move up when mouseover</li>
					</ol>
				]]>
			</html>
			<datebox id="d"/>
		</zk>`,
	);
	const btn = page.locator("zk=$d").locator("zkn=btn"); // its drop-down button
	const x = await measure(btn, "offsetLeft");
	await btn.hover();
	await waitResponse(); // the check below must see the button after the hover
	await expect(measure(btn, "offsetLeft")).toBe(x);
});
