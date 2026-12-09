import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2100338Test.scala.
test("B35-2100338", async ({ page }) => {
	await runZTL();
	const lm1 = page.locator("zk=$lm1");
	const lm2 = page.locator("zk=$lm2");
	const gm1 = page.locator("zk=$gm1");
	const gm2 = page.locator("zk=$gm2");

	const lm_last = page.locator("zk=$lb1").locator("zk=.z-paging").locator("zk=.z-paging-last");
	const gm_last = page.locator("zk=$gd1").locator("zk=.z-paging").locator("zk=.z-paging-last");
	const a = page.locator("zk=.z-listcell");
	const b = page.locator("zk=.z-row .z-label");

	// 1 - click List Model 1
	await lm1.click();

	// click List Model 2
	await lm2.click();
	await expect(a.first()).toHaveText("B option 0"); // the click's change has arrived

	// Verify no error
	await expect(page.locator("zk=.z-messagebox-error")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);

	// Label change
	for (let i = 0; i < 10; i++) {
		// should see the first 10 elements of model 2
		await expect(a.nth(i)).toHaveText("B option " + i);
	}

	// 2 - goto last page
	await lm_last.click();

	// click List Model 1 button
	await lm1.click();
	await expect(a.first()).toHaveText("A option 0"); // the click's change has arrived

	// Verify no error
	await expect(page.locator("zk=.z-messagebox-error")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);

	// Label change
	for (let i = 0; i < 10; i++) {
		// should see the element 0 ~ 9 of model 2
		await expect(a.nth(i)).toHaveText("A option " + i);
	}

	// click List Model 2 button
	await lm2.click();
	await expect(a.first()).toHaveText("B option 60"); // the click's change has arrived

	// Verify no error
	await expect(page.locator("zk=.z-messagebox-error")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);

	// Label change
	for (let i = 0; i < 5; i++) {
		// should see the element 60 ~ 64 of model 2
		await expect(a.nth(i)).toHaveText("B option " + (i + 60));
	}

	// 3 - click Grid Model 1
	await gm1.click();

	// click Grid Model 2
	await gm2.click();
	await expect(b.first()).toHaveText("B option 60"); // the click's change has arrived

	// Verify no error
	await expect(page.locator("zk=.z-messagebox-error")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);

	// Label change
	for (let i = 0; i < 5; i++) {
		// should see element 60 ~ 64 of model 2
		await expect(b.nth(i)).toHaveText("B option " + (i + 60));
	}

	// 4 - goto last page
	// disabled: the grid is on its last page already
	await gm_last.click({ force: true });

	// click Grid Model 1 button
	await gm1.click();
	await expect(b.first()).toHaveText("A option 0"); // the click's change has arrived

	// Verify no error
	await expect(page.locator("zk=.z-messagebox-error")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);

	// Label change
	for (let i = 0; i < 10; i++) {
		// should see element 0 ~ 9 of model 1
		await expect(b.nth(i)).toHaveText("A option " + i);
	}

	// click Grid Model 2 button
	await gm2.click();
	await expect(b.first()).toHaveText("B option 60"); // the click's change has arrived

	// Verify no error
	await expect(page.locator("zk=.z-messagebox-error")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);

	// Label change
	for (let i = 0; i < 5; i++) {
		// should see element 60 ~ 64 of model 2
		await expect(b.nth(i)).toHaveText("B option " + (i + 60));
	}
});
