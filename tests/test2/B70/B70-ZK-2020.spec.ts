import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2020Test.scala.
test("B70-ZK-2020", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				input '123' into textbox and press 'enter' then should be able
				to edit textbox value
			</div>
			<window apply="org.zkoss.zktest.test2.B70_ZK_2020_Composer">
				<grid id="myGrid" hflex="">
					<columns id="record">
						<column>
							<textbox id="myFilter" />
						</column>
					</columns>
				</grid>
			</window>
		</zk>`,
	);
	const tb = page.locator("zk=.z-textbox");
	await tb.pressSequentially("123");
	await expect(tb, "should be able to edit textbox value").toHaveValue("123");
});
