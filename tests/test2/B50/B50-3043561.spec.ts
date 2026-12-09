import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3043561Test.scala.
test("B50-3043561", async ({ page }) => {
	await runZTL(`<decimalbox format="######.##" value="20.0100002288818359375"/>`);
	await expect(page.locator("zk=@decimalbox")).toHaveValue("20.01");
});
