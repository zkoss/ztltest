import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2950309Test.scala.
test("B50-2950309", async ({ page }) => {
	await runZTL(
		`<zk>
			<datebox id="db" readonly="true" />
			<button id="btn" label="disabled" onClick="db.disabled=!db.disabled" />
		</zk>`,
	);
	const db = page.locator("zk=$db");
	const dbBtn = db.locator("zkn=btn"); // its drop-down button
	const btn = page.locator("zk=$btn");
	const pp = page.locator("zk=.z-datebox").locator("zkn=pp"); // its popup
	await dbBtn.click();
	await expect(pp).toBeVisible();
	await dbBtn.click();
	await btn.click();
	await expect(db.locator("zkn=real")).toBeDisabled(); // the click's change has arrived
	await dbBtn.click();
	await expect(pp).toBeHidden();
	await dbBtn.click();
	await btn.click();
	await expect(db.locator("zkn=real")).toBeEnabled(); // the click's change has arrived
	await dbBtn.click();
	await expect(pp).toBeVisible();
});
