import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_629Test.scala.
test("B50-ZK-629", async ({ page }) => {
	await runZTL();
	const db1 = page.locator("zk=$db1");
	const db2 = page.locator("zk=$db2");
	const db3 = page.locator("zk=$db3");
	const db4 = page.locator("zk=$db4");
	const db5 = page.locator("zk=$db5");

	const checkValue = (ele: Locator) =>
		expect(ele, 'You should see the values in each input element "0,5" or "0,00...5", not "5".').toHaveValue(/0,/);

	await checkValue(db1);
	await checkValue(db2.locator("zkn=real")); // its input
	await checkValue(db3);
	await checkValue(db4);
	await checkValue(db5);

	await page.locator("zk=@button").click();
});
