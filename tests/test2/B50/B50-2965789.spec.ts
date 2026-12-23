import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2965789Test.scala.
test("B50-2965789", async ({ page }) => {
	await runZTL(
		`<zk>
			<tree>
				<treechildren>
					<treeitem>
						<treerow>
							<treecell id="tc" label="Test"/>
						</treerow>
					</treeitem>
				</treechildren>
			</tree>
			<button id="btn" label="Click me, you should not see any error." onClick='tc.style =
				"background:red;"'/>
		</zk>`,
	);
	const tc = page.locator("zk=$tc");
	await page.locator("zk=$btn").click();
	await expect(tc).toHaveCSS("background-color", "rgb(255, 0, 0)"); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
