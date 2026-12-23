import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_440Test.scala.
test("B50-ZK-440", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>Click on "Add Item". There should be no javascript error.</div>
			<button id="btn" label="Add Item">
				<attribute name="onClick"><![CDATA[
					Listitem item = new Listitem("item");
					lb.appendChild(item);
					item.setSelected(true);
				]]></attribute>
			</button>
			<bandbox>
				<bandpopup>
					<listbox id="lb" />
				</bandpopup>
			</bandbox>
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
