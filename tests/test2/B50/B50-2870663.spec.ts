import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2870663Test.scala.
test("B50-2870663", async ({ page }) => {
	await runZTL(
		`<vbox>
			<html><![CDATA[
				<p>No value doublebox/decimalbox shall show empty; NOT 'null'.
				<ol>
					<li>You shall see two input box. 1st is a doublebox. 2nd is a decimalbox.</li>
					<li>If you see nothing inside the two input boxes, then it is OK. Otherwise, it is a bug.</li>
				</ol>
			]]></html>
			<hbox>doublebox: <doublebox/></hbox>
			<hbox>decimalbox: <decimalbox/></hbox>
		</vbox>`,
	);
	await expect(page.locator("zk=@doublebox")).toHaveValue("");
	await expect(page.locator("zk=@decimalbox")).toHaveValue("");
});
