import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1799602Test.scala.
test("B30-1799602", async ({ page }) => {
	await runZTL(
		`<window>
			If the popup of combox out of position, that is wrong.
			<tabbox width="100%">
				<tabs>
					<tab label="Geral" />
				</tabs>
				<tabpanels>
					<tabpanel height="240px">
						<grid>
							<rows>
								<row>
									<combobox id="cb" width="150px" readonly="true">
										<comboitem label="Pessoa Física" />
										<comboitem label="Pessoa Jurídica" />
									</combobox>
								</row>
							</rows>
						</grid>
					</tabpanel>
				</tabpanels>
			</tabbox>
		</window>`,
	);
	const cb = page.locator("zk=$cb");
	const pp = cb.locator("zkn=pp"); // its popup
	const offset1x = await measure(cb, "offsetLeft");
	const offset1y = await measure(cb, "offsetTop");
	await cb.locator("zkn=btn").click(); // its drop-down button
	await expect(measure(pp, "offsetLeft")).toBe(offset1x);
	await expectEqualWithin(offset1y + (await measure(cb, "outerHeight")), measure(pp, "offsetTop"), 2);
});
