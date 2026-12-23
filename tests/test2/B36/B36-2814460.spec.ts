import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2814460Test.scala.
test("B36-2814460", async ({ page }) => {
	await runZTL(
		`<zk>
			In opera, you should not see any error.
			<listbox id="box" multiple="true" checkmark="true">
				<listhead>
					<listheader label="Name"/>
					<listheader label="Gender"/>
					<listheader label="Age"/>
					<listheader label="Description"/>
				</listhead>
				<listgroup label="abc" selectable="false"/>
				<listitem>
					<listcell label="Mary"/>
					<listcell label="FEMALE"/>
					<listcell label="18"/>
					<listcell label="A young lady."/>
				</listitem>
				<listitem>
					<listcell label="John"/>
					<listcell label="MALE"/>
					<listcell label="20"/>
					<listcell label="A college student."/>
				</listitem>
				<listitem>
					<listcell label="Jane"/>
					<listcell label="FEMALE"/>
					<listcell label="32"/>
					<listcell label="A remarkable artist."/>
				</listitem>
				<listitem>
					<listcell label="Henry"/>
					<listcell label="MALE"/>
					<listcell label="29"/>
					<listcell label="A graduate."/>
				</listitem>
			</listbox>
		</zk>`,
	);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
