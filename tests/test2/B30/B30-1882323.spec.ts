import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1882323Test.scala.
ignoreBrowsers("ios,android,ff");
test("B30-1882323", async ({ page, isMac }) => {
	await runZTL();
	const intbox = page.locator("zk=.z-intbox");
	// Selects the intbox
	await intbox.click();

	// Press the HOME key
	await intbox.press("Home");
	// The cursor must be in the first position
	if (!isMac) await expect(prop(intbox, "selectionStart")).toBe(0);
	else await caretToLineStart(intbox); // on a Mac Home leaves the caret: put it where the next steps expect it

	// Press the RIGHT key
	await intbox.press("ArrowRight");

	// The cursor must be in the second position
	await expect(prop(intbox, "selectionStart")).toBe(1);

	// Press the RIGHT key
	await intbox.press("ArrowRight");

	// The cursor must be in the third position
	await expect(prop(intbox, "selectionStart")).toBe(2);

	// Press the LEFT key
	await intbox.press("ArrowLeft");

	// The cursor must be in the second position
	await expect(prop(intbox, "selectionStart")).toBe(1);

	// Press the HOME key
	await intbox.press("Home");
	// The cursor must be in the first position
	if (!isMac) await expect(prop(intbox, "selectionStart")).toBe(0);
	else await caretToLineStart(intbox); // on a Mac Home leaves the caret: put it where the next steps expect it

	// Press the RIGHT key
	await intbox.press("ArrowRight");
	// Press the RIGHT key
	await intbox.press("ArrowRight");
	// Press the DEL key
	await intbox.press("Delete");
	await expect(intbox).toHaveValue("1245"); // the Delete key's change has arrived
	// The cursor must be in the first position
	await expect(prop(intbox, "selectionStart")).toBe(2);

	// Press the END key
	await intbox.press("End");
	// The cursor must be in the last position (5-1 deleted)
	if (!isMac) await expect(prop(intbox, "selectionStart")).toBe(4);
});
