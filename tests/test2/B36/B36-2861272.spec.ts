import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2861272Test.scala.
test("B36-2861272", async ({ page }) => {
	await runZTL(
		`<zk>
			You should see both item "One" and "Three" into the list.
			<listbox rows="1" mold="select">
				<listitem label="One"/>
				<listitem label="Two" visible="false"/>
				<listitem label="Three"/>
			</listbox>
		</zk>`,
	);
	await expect(page.locator("zk=select option")).toHaveCount(2);
	await expect(page.locator("zk=select option:eq(0)")).toHaveText("One");
	await expect(page.locator("zk=select option:eq(1)")).toHaveText("Three");
});
