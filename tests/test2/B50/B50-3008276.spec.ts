import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3008276Test.scala.
test("B50-3008276", async ({ page }) => {
	await runZTL(
		`<zk>
			<listbox>
				<listhead>
					<listheader hflex="1"/>
				</listhead>
			</listbox>
		</zk>`,
	);
	await expect(page.locator("zk=.z-modal-mask")).toHaveCount(0);
});
