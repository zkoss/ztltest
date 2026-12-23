import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F30/F30_1598234Test.scala.
test("F30-1598234", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>[ 1598234 ] strict autocomplete in comboboxes</n:p>
			<n:p>1. Type a text which not in comboitem.</n:p>
			<n:p>2. Focus on other place but comboitem, and it should display a error message</n:p>
			<combobox id="cb" onChanging="msg.value = event.value" constraint="strict">
				<comboitem label="Simple and Rich" />
				<comboitem label="Cool!" />
				<comboitem label="Thumbs Up!" />
			</combobox>
			<label id="msg" />
		</zk>`,
	);
	const cb = page.locator("zk=$cb");
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(0);
	const inp = cb.locator("zkn=real"); // its input
	await inp.clear();
	await inp.pressSequentially("abc");
	await blurField(inp);
	await expect(page.locator("zk=$msg")).toHaveText("abc");
	await blurField(cb);
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(1);
});
