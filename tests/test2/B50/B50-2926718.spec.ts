import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2926718Test.scala.
test("B50-2926718", async ({ page }) => {
	await runZTL(
		`<zk>You should see "$123.3" in the decimalbox: <decimalbox format="$###.##" value="123.30" width="150px" /></zk>`,
	);
	await expect(page.locator("zk=@decimalbox")).toHaveValue("$123.3");
});
