import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2280258Test.scala.
test("B35-2280258", async ({ page }) => {
	await runZTL();
	const hbox = page.locator("zk=$hb");
	// Cell width, locate with selector by id
	const c1 = firstChild(hbox);
	const c2 = lastChild(hbox);

	// Cell text
	const c1t = await c1.innerText();
	const c2t = await c2.innerText();

	// Compare label and real width
	await expectEqualWithin(parseInt(c1t), measure(c1, "width"), 2);
	await expectEqualWithin(parseInt(c2t), measure(c2, "width"), 2);
});
