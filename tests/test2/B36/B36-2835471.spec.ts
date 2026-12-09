import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2835471Test.scala.
test("B36-2835471", async ({ page }) => {
	await runZTL(
		`<panel title="My First Window" border="normal" width="250px">
			<caption label="Hello, World!"/>
			<panelchildren>
				You should see the title is "My First Window - Hello, World!"
			</panelchildren>
		</panel>`,
	);
	await expect(page.locator("zk=@caption")).toHaveText("My First Window - Hello, World!");
});
