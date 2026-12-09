import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2948193Test.scala.
test("B50-2948193", async ({ page }) => {
	await runZTL(
		`<zk>
			Please click invalidate button, and it will not happen js error.
			<button id="btn" label="invalidate" onClick="center.invalidate();"/>
			<borderlayout width="100%" height="100%">
				<center id="center" >
					<listbox vflex="true" />
				</center>
			</borderlayout>
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
