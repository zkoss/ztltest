import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/userguide/form/HelloTest.scala.
test("Hello", async ({ page }) => {
	await runZTL(
		`<window title="My First window" border="normal" width="200px">
			<label value="Hello, World!" />
			<button label="Hi" onClick='alert("Welcome")'/>
		</window>`,
	);
	await expect(page.locator("zk=.z-window-header")).toHaveText("My First window");
	await expect(page.locator("zk=.z-label")).toHaveText("Hello, World!");
});
