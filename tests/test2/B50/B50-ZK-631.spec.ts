import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_631Test.scala.
test("B50-ZK-631", async ({ page }) => {
	await runZTL();
	const dob = page.locator("zk=$dob");
	const doberr = page.locator("zk=$doberr");
	await dob.locator("zk=input").first().pressSequentially("abc"); // its input field, not the one in its popup
	await doberr.click();
	const errMsg = prop(doberr, "innerHTML");
	await expect(errMsg, "should display custom error about date format").toContain("abc");
	await expect(errMsg, "should display custom error about date format").toContain("yyyy/MM/dd");
});
