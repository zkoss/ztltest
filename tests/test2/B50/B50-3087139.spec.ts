import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3087139Test.scala.
test("B50-3087139", async ({ page }) => {
	await runZTL(
		`<zk>
			It is correct if you see no JavaScript error, and OK to select items.
			<listbox id="lb" mold="select">
				<listitem>
					<listcell label="abc">
						<textbox/>
					</listcell>
				</listitem>
			</listbox>
		</zk>`,
	);
	await page.locator("zk=$lb").selectOption({ label: "abc" });
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
