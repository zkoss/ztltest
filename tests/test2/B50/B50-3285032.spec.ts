import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3285032Test.scala.
test("B50-3285032", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Press the button, if an error is shown, it is a bug.</li>
				</ol>
			]]></html>
			<grid>
				<frozen id="f" columns="3" />
				<columns>
					<column label="1" />
					<column label="2" />
					<column label="3" />
					<column label="4" />
					<column label="5" />
				</columns>
				<rows>
					<row>
						<div>1</div>
						<div>2</div>
						<div>3</div>
						<div>4</div>
						<div>5</div>
					</row>
				</rows>
			</grid>
			<button label="Go" onClick='lb.value = "" + f.start' />
			<label id="lb" />
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=$lb")).toHaveText("0"); // the click's change has arrived
	await expect(page.locator("zk=@window")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
