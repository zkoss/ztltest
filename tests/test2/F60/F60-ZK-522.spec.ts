import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_522Test.scala.
test("F60-ZK-522", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>This page should displaied without any problem.</div>
			<tablelayout columns="3">
				<custom-attributes org.zkoss.zul.image.preload="true"/>
				<tablechildren rowspan="2">
					<window width="300px" height="500px" title="test window" border="normal" />
				</tablechildren>
				<tablechildren>
					<listbox height="250px" width="250px">
						<listhead>
							<listheader label="test listbox" />
						</listhead>
						<listitem>
							<listcell> test listbox</listcell>
						</listitem>
					</listbox>
				</tablechildren>
				<tablechildren>
					<groupbox mold="3d" height="250px" width="250px" open="true">
						<caption image="/test2/img/inet.png" label="Testing Group Box" />
						<div style="background:#B8D335" vflex="1"> or vflex="1"</div>
					</groupbox>
				</tablechildren>
				<tablechildren colspan="2">
					<window height="245px" title="test window" border="normal" />
				</tablechildren>
			</tablelayout>
		</zk>`,
	);
	await expect(
		page.locator("zk=.z-listheader:contains(test listbox)"),
		"The listbox in tablechildren is displayed well",
	).toHaveCount(1);
});
