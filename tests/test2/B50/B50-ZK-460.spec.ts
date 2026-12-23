import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_460Test.scala.
test("B50-ZK-460", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>Click on the up/down button of Spinner/Timebox.
				The value should NOT be shown immediately on the right.
				(i.e. onChange shall NOT be fire upon clicking on up/down button.)</div>
			<listbox width="350px">
				<listitem>
					<listcell>
						<spinner onChange='lc1.label = event.value' />
					</listcell>
					<listcell id="lc1" />
				</listitem>
				<listitem>
					<listcell>
						<timebox onChange='lc2.label = event.value' />
					</listcell>
					<listcell id="lc2" />
				</listitem>
			</listbox>
		</zk>`,
	);
	const lc1 = page.locator("zk=$lc1");
	const lc2 = page.locator("zk=$lc2");
	const spinner = page.locator("zk=.z-spinner");
	const timebox = page.locator("zk=.z-timebox");
	const timeboxUp = timebox.locator("zkn=btn-up"); // its up button

	await spinner.locator("zkn=btn-up").click(); // its up button
	await expect(prop(lc1, "value")).toBeUndefined();
	await spinner.locator("zkn=btn-down").click(); // its down button
	await expect(prop(lc1, "value")).toBeUndefined();
	await timeboxUp.click();
	await timeboxUp.click();
	await expect(prop(lc2, "value")).toBeUndefined();
	await timebox.locator("zkn=btn-down").click(); // its down button
	await expect(prop(lc2, "value")).toBeUndefined();
});
