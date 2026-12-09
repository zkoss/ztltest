import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1588Test.scala.
test("B65-ZK-1588", async ({ page }) => {
	await runZTL(
		`<zk>
			<div height="100%">
				<div height="90%">
					when click the button of bandbox, the popup should be above bandbox.
				</div>
				<div height="10%">
					<bandbox id="bd" mold="rounded" xmlns:w="client">
						<bandpopup>
							<vbox>
								<hbox>
									Search
									<textbox />
								</hbox>
								<listbox width="200px"
									onSelect="bd.value=self.selectedItem.label; bd.close();">
									<listhead>
										<listheader label="Name" />
										<listheader label="Description" />
									</listhead>
									<listitem>
										<listcell label="John" />
										<listcell label="CEO" />
									</listitem>
									<listitem>
										<listcell label="Joe" />
										<listcell label="Engineer" />
									</listitem>
									<listitem>
										<listcell label="Mary" />
										<listcell label="Supervisor" />
									</listitem>
									<listitem>
										<listcell label="John" />
										<listcell label="CEO" />
									</listitem>
									<listitem>
										<listcell label="Joe" />
										<listcell label="Engineer" />
									</listitem>
									<listitem>
										<listcell label="Mary" />
										<listcell label="Supervisor" />
									</listitem>
									<listitem>
										<listcell label="John" />
										<listcell label="CEO" />
									</listitem>
									<listitem>
										<listcell label="Joe" />
										<listcell label="Engineer" />
									</listitem>
									<listitem>
										<listcell label="Mary" />
										<listcell label="Supervisor" />
									</listitem>
								</listbox>
							</vbox>
						</bandpopup>
					</bandbox>
				</div>
			</div>
		</zk>`,
	);
	const bandbox = page.locator("zk=.z-bandbox");
	const pp = bandbox.locator("zkn=pp"); // its popup
	await bandbox.locator("zkn=btn").click(); // its drop-down button
	await waitResponse(); // the slide-down leaves no mark when it ends, and the measures below need it done
	await expect
		.poll(
			async () =>
				(await measure(pp, "offsetTop")) + (await measure(pp, "height")) <=
				(await measure(bandbox.locator("zkn=real"), "offsetTop")), // its input
			{ message: "when click the button of bandbox, the popup should be above bandbox." },
		)
		.toBe(true);
});
