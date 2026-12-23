import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2077748Test.scala.
test("B35-2077748", async ({ page }) => {
	await runZTL(
		`<zk>
			<div style="align:center"><label>
				Use columnlayout to arrange contents in window, the window in the middle
				column should be in the center of Browser window
			</label></div>
			<columnlayout>
				<columnchildren width="50%">
					<panel>
						<panelchildren><window></window></panelchildren>
					</panel>
				</columnchildren>
				<columnchildren width="300px">
					<panel>
						<panelchildren>
							<window id="centerWindow" border="normal">
								<div style="align:center">
									<label style="font-weight:bold">
										I am the center of browser! (That is correct!)
									</label>
								</div>
							</window>
						</panelchildren>
					</panel>
				</columnchildren>
				<columnchildren width="50%">
					<panel>
						<panelchildren><window></window></panelchildren>
					</panel>
				</columnchildren>
			</columnlayout>
		</zk>`,
	);
});
