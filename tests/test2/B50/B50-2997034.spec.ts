import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2997034Test.scala.
test("B50-2997034", async ({ page }) => {
	await runZTL();
	const div = page.locator("zk=$div");
	const li1 = page.locator("zk=$li1");
	// for breeze compatible , we change the specify the value ,
	// we just use the li1's position top for scroll value.
	await div.evaluate((n, y) => {
		n.scrollTop = y;
	}, await measure(li1, "positionTop"));
	let curScrollTop = await measure(div, "scrollTop");
	curScrollTop -= 10;
	await div.evaluate((n, y) => {
		n.scrollTop = y;
	}, curScrollTop);
	await li1.locator("zkn=cm").click(); // its checkmark
	await waitResponse(); // the check below must see the reply
	await expectEqualWithin(curScrollTop, measure(div, "scrollTop"), 10);
});
