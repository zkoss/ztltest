import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1593674Test.scala.
test("B30-1593674", async ({ page }) => {
	await runZTL(
		`<groupbox onClick="" xmlns:h="http://www.w3.org/1999/xhtml">
			<caption label="User Information"/>
			<h:form action="service.zul">
				<h:input type="submit" value="Submit"/>
			</h:form>
		</groupbox>`,
	);
	const submit = page.locator("zk=:submit");
	await expect(submit).toHaveCount(1);
	await submit.click();
	await page.waitForURL(/service\.zul/); // the form's page has opened
	await expect(page.locator("zk=div.z-error")).toHaveCount(0);
});
