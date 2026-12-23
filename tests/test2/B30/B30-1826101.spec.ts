import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1826101Test.scala.
test("B30-1826101", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<window>

				<n:ol>
					<n:li>Listbox with mold = paging:</n:li>
					<n:li>It should have scrollbar when columns do not fit in the container;</n:li>
					<n:li>It shouldn't allow to set the size of columns smaller than contents in IE6.0. </n:li>
				</n:ol>

			</window>
			<window title="listbox demo" border="normal" width="80px">

				<listbox width="95%" mold="paging">
					<listhead sizable="true">
						<listheader width="200px" label="name" sort="auto" />
						<listheader width="200px" label="gender" sort="auto" />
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
			</window>
		</zk>`,
	);
	const listbox = page.locator("zk=.z-listbox");
	const listitem = page.locator("zk=.z-listitem:eq(0)");
	await expect.poll(async () => (await measure(listitem, "width")) > (await measure(listbox, "width"))).toBe(true);
});
