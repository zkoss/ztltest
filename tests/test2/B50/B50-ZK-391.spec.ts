import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_391Test.scala.
ignoreBrowsers("ios,android");
test("B50-ZK-391", async ({ page }) => {
	await runZTL();
	const lb1 = page.locator("zk=$lb1");
	const lb2 = page.locator("zk=$lb2");
	const lb3 = page.locator("zk=$lb3");
	const javaLbl = page.locator("zk=$javaLbl");

	const checkPopup = async (lb: Locator, ppName: string) => {
		await lb.hover();
		const pp = page.locator(`zk=$${ppName}`);

		// wait at most 3 seconds
		await expect(pp).toContainText("content here"); // the popup's content has arrived
		await expect(pp, "popup should exist and visible").toHaveCount(1);
		await expect(prop(pp, "style.visibility")).toBe("visible");
		await expect(prop(pp, "style.display"), "popup should exist and visible").not.toContain("none");
		await expect
			.poll(
				async () => {
					const ppRight = (await measure(pp, "offsetLeft")) + (await measure(pp, "outerWidth"));
					const lbRight = (await measure(lb, "offsetLeft")) + (await measure(lb, "outerWidth"));
					return Math.abs(ppRight - lbRight) <= 10;
				},
				{ message: "the right side of popup should close to and slightly over the right side of label" },
			)
			.toBe(true);
		await page.locator("zk=$l1").hover();
	};

	await checkPopup(lb1, "zulPu1");
	await checkPopup(lb2, "zulPu2");
	await checkPopup(lb3, "zulPu3");
	await checkPopup(javaLbl, "javaPu");
});
