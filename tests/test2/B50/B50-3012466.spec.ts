import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3012466Test.scala.
test("B50-3012466", async ({ page }) => {
	await runZTL(
		`<zk>
			Please select 'a' or 'b', you should see the result as you selected.
			<listbox mold="select" onSelect="self.selectedItem.invalidate();">
				<listitem label="a"/>
				<listitem label="b"/>
				<listitem label="c" selected="true"/>
			</listbox>
		</zk>`,
	);
	const select = page.locator("zk=@select");
	await select.selectOption({ label: "b" });
	await waitResponse(); // the check below must see the redrawn option
	await expect(select.locator("zk=option:selected")).toHaveText("b");
	await select.selectOption({ label: "a" });
	await waitResponse(); // the check below must see the redrawn option
	await expect(select.locator("zk=option:selected")).toHaveText("a");
});
