import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3097199Test.scala.
test("B50-3097199", async ({ page }) => {
	await runZTL(
		`<zk>
			<combobox id="cb" constraint="strict:Please select">
				<comboitem label="Simple and Rich"
					description="The simplest way to make Web applications rich" />
				<comboitem label="Cool!" description="The coolest technology" />
				<comboitem label="Ajax and RIA"
					description="Rich Internet Application by Ajax" />
			</combobox>
		</zk>`,
	);
	const inp = page.locator("zk=$cb").locator("zkn=real"); // its input
	await inp.pressSequentially("Test");
	await blurField(inp);
	await inp.press("Tab");
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(1);
	await expect(prop(page.locator("zk=.z-errorbox-content"), "innerHTML")).toBe("Please select");
});
