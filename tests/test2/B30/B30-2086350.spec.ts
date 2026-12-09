import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2086350Test.scala.
test("B30-2086350", async ({ page }) => {
	await runZTL(
		`<zk>
			Please click the "Click Me!" header of the nested listbox, and then no error appears.(That is correct)
			<listbox width="400px" onSelect='alert(self.selectedItem.uuid);'>
				<listhead sizable="true">
					<listheader label="name" sort="auto" />
					<listheader label="gender" sort="auto" />
				</listhead>
				<listitem>
					<listcell>
						<listbox width="250px">
							<listhead sizable="true">
								<listheader id="lh" label="Click Me!" sort="auto" />
								<listheader label="gender" sort="auto" />
							</listhead>
							<listitem>
								<listcell label="Mary" />
								<listcell label="FEMALE" />
							</listitem>
							<listitem>
								<listcell label="John" />
								<listcell label="MALE" />
							</listitem>
							<listitem>
								<listcell label="Jane" />
								<listcell label="FEMALE" />
							</listitem>
							<listitem>
								<listcell label="Henry" />
								<listcell label="MALE" />
							</listitem>
						</listbox>

					</listcell>
					<listcell label="FEMALE" />
				</listitem>
				<listitem>
					<listcell label="John" />
					<listcell label="MALE" />
				</listitem>
				<listitem>
					<listcell label="Jane" />
					<listcell label="FEMALE" />
				</listitem>
				<listitem>
					<listcell label="Henry" />
					<listcell label="MALE" />
				</listitem>
			</listbox>
		</zk>`,
	);
	await page.locator("zk=$lh").click();
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
