import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3196813Test.scala.
test("B50-3196813", async ({ page }) => {
	await runZTL(
		`<zk>
			You shouldn't see any Javascript error after the page is ready.
			<separator/>
			<zscript><![CDATA[
				Constraint YearCons = new Constraint() {
					public void validate(Component comp, Object value)throws WrongValueException {
					}
				};
			]]></zscript>
			<spinner constraint="\${YearCons}"/>
			<doublespinner constraint="\${YearCons}"/>
		</zk>`,
	);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
