import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2688620Test.scala.
test("B36-2688620", async ({ page }) => {
	await runZTL();
	const d = new Date();
	const str = [d.getHours() % 12 || 12, d.getMonth() + 1, d.getSeconds()]
		.map((n) => String(n).padStart(2, "0"))
		.join(":");
	const msg = "[" + str.substring(0, 2) + "] should be selected";
	const input = page.locator("zk=@timebox").locator("zk=input");
	await expect
		.poll(async () => [await prop(input, "selectionStart"), await prop(input, "selectionEnd")].toString(), {
			message: msg,
		})
		.toBe("0,2");
});
