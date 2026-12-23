import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2487562Test.scala.
test.skip(({ isMac }) => isMac, "Home and End don't move the caret on a Mac (macOS's key bindings)");
test("B30-2487562", async ({ page }) => {
	await runZTL(
		`<window title="Listbox" border="normal">
			Please press HOME and END on the keyboard, you should see that the cursor in the input element works well. (Firefox 3 only)
			<listbox rows="2">
				<listitem>
					<listcell>
						<textbox value="Jerry" width="150px" focus="true"/>
					</listcell>
				</listitem>
				<listitem label="Inbox"/>
				<listitem label="Received"/>
				<listitem label="Draft"/>
			</listbox>
		</window>`,
	);
	const tb = page.locator("zk=@textbox");

	// Press the HOME key
	await tb.press("Home");
	// The cursor must be in the first position
	await expect(prop(tb, "selectionStart")).toBe(0);

	// Press the END key
	await tb.press("End");
	// The cursor must be in the last position (Jerry length == 5)
	await expect(prop(tb, "selectionStart")).toBe(5);
});
