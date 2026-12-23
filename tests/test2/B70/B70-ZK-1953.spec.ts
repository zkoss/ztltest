import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_1953Test.scala.
test("B70-ZK-1953", async ({ page }) => {
	await runZTL(
		`<?page title="Checkmark Listhead Listbox" contentType="text/html;charset=UTF-8"?>
		<zk>
			<window title="Checkmark Listhead Listbox" border="normal">
				<label value="Listhead's checkmark should be invisible "/>
				<div>
					<listbox width="300px" checkmark="true" multiple="true">
						<listhead>
							<listheader>
								<label value="Can an empty list be all selected?"/>
							</listheader>
						</listhead>
					</listbox>
				</div>
			</window>
		</zk>`,
	);
	await expect(
		page.locator("zk=.z-listheader-checked"),
		"Listhead's checkmark should be invisible",
	).toHaveCount(0);
});
