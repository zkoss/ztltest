import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2778524Test.scala.
test("B36-2778524", async ({ page }) => {
	await runZTL(
		`<zk>
			<vbox>
				Choice date at the datebox, it should be ok (the year should not always 1999).
				<datebox id="db1" format="dd.MM.yyyy" />
				Choice date at the datebox, it should not show any error.
				<datebox id="db2" format="dd.MM.yyyy" lenient="false" />
			</vbox>
		</zk>`,
	);
	const db1 = page.locator("zk=$db1");
	const db2 = page.locator("zk=$db2");
	await db1.locator("zkn=btn").click(); // its drop-down button
	await db1.locator("zkn=pp").locator("zk=@calendar").locator("td").nth(12).click(); // a day in its popup's calendar
	await expect(db1.locator("zkn=real")).not.toHaveValue(/1999/); // its input
	await db2.locator("zkn=btn").click(); // its drop-down button
	await db2.locator("zkn=pp").locator("zk=@calendar").locator("td").nth(12).click(); // a day in its popup's calendar
	await blurField(db2.locator("zkn=real")); // its input
	await expect(page.locator("zk=div.z-errorbox")).toHaveCount(0);
});
