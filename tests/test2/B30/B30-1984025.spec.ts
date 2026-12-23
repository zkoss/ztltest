import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1984025Test.scala.
test("B30-1984025", async ({ page }) => {
	await runZTL(
		`<window title="Test" border="normal">
			You should see the "Ready" footer in this demo.
			<listbox width="250px" height="400px">
				<listhead sizable="true">
					<listheader label="name" sort="auto"/>
					<listheader label="gender" sort="auto"/>
				</listhead>
				<listitem>
					<listcell label="Mary"/>
					<listcell label="FEMALE"/>
				</listitem>
				<listitem>
					<listcell label="John"/>
					<listcell label="MALE"/>
				</listitem>
				<listitem>
					<listcell label="Jane"/>
					<listcell label="FEMALE"/>
				</listitem>
				<listitem>
					<listcell label="Henry"/>
					<listcell label="MALE"/>
				</listitem><listfoot>
					<listfooter label="Ready" />
				</listfoot>
			</listbox>
		</window>`,
	);
	await expect(page.locator("zk=@listfooter:visible")).toHaveText("Ready");
});
