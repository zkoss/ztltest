import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3032885Test.scala.
test("B50-3032885", async ({ page }) => {
	await runZTL(
		`<zk>
			<vbox>
				<div><combobox mold="rounded" inplace="true" />&lt;&lt;Combobox Here</div>
				<div><bandbox mold="rounded" inplace="true" />&lt;&lt;Bandbox Here</div>
				<div><datebox mold="rounded" inplace="true" />&lt;&lt;Datebox Here</div>
				<div><timebox mold="rounded" inplace="true" />&lt;&lt;Timebox Here</div>
				<div><spinner mold="rounded" inplace="true" />&lt;&lt;Spinner Here</div>
				<label>When any of the Combo Input above gets focus, this label will be pushed down.</label>
			</vbox>
		</zk>`,
	);
	for (const [i, widget] of ["@combobox", "@bandbox", "@datebox", "@timebox", "@spinner"].entries()) {
		const label = page.locator(`zk=@label:eq(${i})`); // the "<<… Here" text beside it
		const t1 = await measure(label, "offsetTop");
		await page.locator(`zk=${widget}`).locator("zkn=real").focus(); // its input
		await expect(measure(label, "offsetTop")).toBe(t1);
	}
});
